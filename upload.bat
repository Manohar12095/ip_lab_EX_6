@echo off
title Push to GitHub - ip_lab_EX_6
echo ========================================================
echo        Uploading Project to GitHub Repository
echo ========================================================
echo Target Remote: https://github.com/Manohar12095/ip_lab_EX_6.git
echo.
git init
git branch -M main
git remote remove origin 2>nul
git remote add origin https://github.com/Manohar12095/ip_lab_EX_6.git
git add .
git commit -m "Upload ip_lab_EX_6 project"
git push -u origin main
echo.
echo ========================================================
echo        Upload Process Finished!
echo ========================================================
pause
