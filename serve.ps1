$port = 4174
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "Serving $root on http://localhost:$port"
Set-Location $root
py -m http.server $port
