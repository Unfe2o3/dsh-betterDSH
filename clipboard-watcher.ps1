$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)
$OutputEncoding = [System.Text.UTF8Encoding]::new($false)

Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

Add-Type -TypeDefinition @'
using System.Runtime.InteropServices;
public static class DshScreenshotClipboard
{
    [DllImport("user32.dll")]
    public static extern uint GetClipboardSequenceNumber();
}
'@

function Write-WatcherLine([string]$line) {
    [Console]::Out.WriteLine($line)
    [Console]::Out.Flush()
}

function Write-WatcherError($errorRecord) {
    $payload = [pscustomobject]@{
        type = 'error'
        message = [string]$errorRecord.Exception.Message
    }
    Write-WatcherLine ($payload | ConvertTo-Json -Compress)
}

# The clipboard sequence number changes whenever any application writes the
# clipboard. Waiting for one quiet poll after a change lets the Snipping Tool
# finish publishing the final bitmap before this script reads it.
$pollMs = 220
$lastSequence = [DshScreenshotClipboard]::GetClipboardSequenceNumber()
$pendingSequence = $null
$lastHash = ''
$primed = $false

Write-WatcherLine '{"type":"ready"}'

while ($true) {
    Start-Sleep -Milliseconds $pollMs
    try {
        $sequence = [DshScreenshotClipboard]::GetClipboardSequenceNumber()

        if (-not $primed) {
            $image = $null
            try {
                $image = [System.Windows.Forms.Clipboard]::GetImage()
            } catch {
                $image = $null
            }

            if ($null -ne $image) {
                $stream = New-Object System.IO.MemoryStream
                $sha = [System.Security.Cryptography.SHA1]::Create()
                try {
                    $image.Save($stream, [System.Drawing.Imaging.ImageFormat]::Png)
                    $lastHash = ([System.BitConverter]::ToString($sha.ComputeHash($stream.ToArray()))).Replace('-', '')
                } finally {
                    $sha.Dispose()
                    $stream.Dispose()
                    $image.Dispose()
                }
            } else {
                $lastHash = ''
            }

            $lastSequence = $sequence
            $primed = $true
            continue
        }

        if ($sequence -ne $lastSequence) {
            $lastSequence = $sequence
            $pendingSequence = $sequence
            continue
        }

        if ($null -eq $pendingSequence) {
            continue
        }

        # One quiet poll has passed. Read the final clipboard image; on a
        # transient clipboard lock, keep the pending sequence and retry.
        try {
            $image = [System.Windows.Forms.Clipboard]::GetImage()
        } catch {
            continue
        }

        $pendingSequence = $null
        if ($null -eq $image) {
            $lastHash = ''
            continue
        }

        $stream = New-Object System.IO.MemoryStream
        $sha = [System.Security.Cryptography.SHA1]::Create()
        try {
            $image.Save($stream, [System.Drawing.Imaging.ImageFormat]::Png)
            $bytes = $stream.ToArray()
            $hash = ([System.BitConverter]::ToString($sha.ComputeHash($bytes))).Replace('-', '')
            $width = $image.Width
            $height = $image.Height
        } finally {
            $sha.Dispose()
            $stream.Dispose()
            $image.Dispose()
        }

        if ($hash -eq $lastHash) {
            continue
        }
        $lastHash = $hash

        $base64 = [System.Convert]::ToBase64String($bytes)
        $line = '{"type":"image","hash":"' + $hash + '","width":' + $width + ',"height":' + $height + ',"png":"' + $base64 + '"}'
        Write-WatcherLine $line
    } catch {
        Write-WatcherError $_
    }
}
