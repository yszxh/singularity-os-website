@echo off
setlocal

REM Define the target directory for assets
set "ASSET_DIR=assets"

REM Create the assets directory if it doesn't exist
if not exist "%ASSET_DIR%" (
    echo Creating directory: %ASSET_DIR%
    mkdir "%ASSET_DIR%"
)

echo Starting asset download...

REM URLs and corresponding filenames
curl -o "%ASSET_DIR%/bg_slide_1.jpeg" "https://ark-content-generation-v2-cn-beijing.tos-cn-beijing.volces.com/doubao-seedream-3-0-t2i/021754018454217001032faed5dfc8445433915e904edcd992d2c.jpeg"
echo Downloaded bg_slide_1.jpeg

curl -o "%ASSET_DIR%/bg_slide_2.jpeg" "https://ark-content-generation-v2-cn-beijing.tos-cn-beijing.volces.com/doubao-seedream-3-0-t2i/021754018470622b5442b27b61f462aedab89eedea41210c161b3.jpeg"
echo Downloaded bg_slide_2.jpeg

curl -o "%ASSET_DIR%/bg_slide_3.jpeg" "https://ark-content-generation-v2-cn-beijing.tos-cn-beijing.volces.com/doubao-seedream-3-0-t2i/0217540184842972f70f657bd8436036c845307d32cf8bbd23d3e.jpeg"
echo Downloaded bg_slide_3.jpeg

curl -o "%ASSET_DIR%/bg_slide_4.jpeg" "https://ark-content-generation-v2-cn-beijing.tos-cn-beijing.volces.com/doubao-seedream-3-0-t2i/0217540184970184c0b6e287e1df0316b6f4b7bb0d4222c9ab00a.jpeg"
echo Downloaded bg_slide_4.jpeg

echo.
echo All assets downloaded successfully to the '%ASSET_DIR%' folder.

endlocal