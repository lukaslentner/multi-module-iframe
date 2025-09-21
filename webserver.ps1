$Rand = -join ((65..90) + (97..122) + (48..57) | Get-Random -Count 6 | ForEach-Object {[char]$_})
$ContainerName = "local-apache-$Rand"
$HostPort = 8080
$LocalPath = (Get-Location).Path

Write-Host "Starting Apache HTTPD server at http://localhost:$HostPort"
docker run --rm -d `
    --name ${ContainerName} `
    -p ${HostPort}:80 `
    -v "${LocalPath}:/usr/local/apache2/htdocs/" `
    httpd:2.4

if ($LASTEXITCODE -ne 0) {
    Write-Error "Docker failed to start the container. Make sure Docker is running and the image is available."
    pause
    exit 1
}

Write-Host "Container name: ${ContainerName}" -ForegroundColor Gray
Write-Host "Press any key to stop the server and close this window..."
$x = $host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

Write-Host "Stopping and removing container $ContainerName..."
docker stop ${ContainerName} | Out-Null
Stop-Process -Id $PID