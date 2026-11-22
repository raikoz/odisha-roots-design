@echo off
cd /d "C:\Users\Samsung\OneDrive\Desktop\Antigravity\OSA\odisha-roots-design-repo"
echo ========================================================
echo Deploying OSA Web Platform to Vercel Production
echo ========================================================
echo.
call npx vercel deploy --prebuilt --prod
if %errorlevel% neq 0 (
    echo.
    echo Logging into your Vercel account...
    call npx vercel login
    echo.
    echo Retrying deployment to production...
    call npx vercel deploy --prebuilt --prod
)
echo.
echo Linking production alias to odishasociety.vercel.app...
call npx vercel alias set osa.vercel.app odishasociety.vercel.app
echo.
echo ========================================================
echo Deployment process finished.
echo ========================================================
pause
