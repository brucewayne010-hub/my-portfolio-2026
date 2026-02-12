@echo off
cls
echo ========================================
echo   PORTFOLIO DEPLOYMENT HELPER
echo ========================================
echo.
echo I'll open the necessary pages for you!
echo Just follow the simple steps.
echo.
pause

echo.
echo Opening GitHub to create repository...
start https://github.com/new?name=arav-portfolio&description=My+Portfolio+Website&visibility=public

echo.
echo ========================================
echo STEP 1: Create GitHub Repository
echo ========================================
echo.
echo A browser window just opened to GitHub.
echo.
echo Please:
echo 1. Make sure you're logged in to GitHub
echo 2. Repository name should be: arav-portfolio
echo 3. Make it PUBLIC
echo 4. DO NOT check "Initialize with README"
echo 5. Click "Create repository"
echo.
echo Once created, press any key here...
pause

cls
echo.
echo ========================================
echo STEP 2: Pushing Your Code
echo ========================================
echo.
echo Now I'll push your portfolio code to GitHub...
echo.

git remote remove origin 2>nul
git remote add origin https://github.com/phutcop/arav-portfolio.git
git add .
git commit -m "Update portfolio - I-Spy and Pop Culture News" 2>nul
git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo SUCCESS! Code pushed to GitHub!
    echo ========================================
    echo.
    echo Opening GitHub Pages settings...
    start https://github.com/phutcop/arav-portfolio/settings/pages
    echo.
    echo ========================================
    echo STEP 3: Enable GitHub Pages
    echo ========================================
    echo.
    echo A browser window just opened.
    echo.
    echo Please:
    echo 1. Under "Source", select: GitHub Actions
    echo 2. Wait 2-3 minutes for deployment
    echo 3. Your site will be live at:
    echo    https://phutcop.github.io/arav-portfolio/
    echo.
) else (
    echo.
    echo ========================================
    echo AUTHENTICATION NEEDED
    echo ========================================
    echo.
    echo GitHub needs you to log in first.
    echo.
    echo Please run this command manually:
    echo git push -u origin main
    echo.
    echo Then follow the login prompts.
    echo.
)

echo.
pause
