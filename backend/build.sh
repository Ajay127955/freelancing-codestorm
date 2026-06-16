#!/usr/bin/env bash
# Exit immediately if any command exits with a non-zero status
set -o errexit

echo "Installing Python dependencies..."
pip install -r requirements.txt

echo "Running Django migrations..."
python manage.py migrate

echo "Collecting static files for WhiteNoise..."
python manage.py collectstatic --no-input

echo "Build script completed successfully!"
