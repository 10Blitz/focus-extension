Add-Type -AssemblyName System.Drawing

foreach ($size in @(16, 48, 128)) {
    $bmp = New-Object System.Drawing.Bitmap($size, $size)
    $graphics = [System.Drawing.Graphics]::FromImage($bmp)

    # Fill background
    $bgBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(10, 14, 26))
    $graphics.FillRectangle($bgBrush, 0, 0, $size, $size)

    # Draw circle border
    $borderWidth = [Math]::Max(2, $size / 16)
    $pen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(0, 255, 136), $borderWidth)
    $margin = $pen.Width
    $graphics.DrawEllipse($pen, $margin, $margin, $size - $margin * 2, $size - $margin * 2)

    # Draw 'F' text
    $fontSize = [int]($size * 0.4)
    $font = New-Object System.Drawing.Font('Courier New', $fontSize, [System.Drawing.FontStyle]::Bold)
    $brush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(0, 255, 136))
    $stringFormat = New-Object System.Drawing.StringFormat
    $stringFormat.Alignment = [System.Drawing.StringAlignment]::Center
    $stringFormat.LineAlignment = [System.Drawing.StringAlignment]::Center
    $centerX = $size / 2
    $centerY = $size / 2
    $graphics.DrawString('F', $font, $brush, $centerX, $centerY, $stringFormat)

    # Save
    $filename = "icon-$size.png"
    $bmp.Save($filename, [System.Drawing.Imaging.ImageFormat]::Png)
    Write-Host "Created $filename"

    $graphics.Dispose()
    $bmp.Dispose()
}

Write-Host "All icons created successfully!"
