import subprocess
import sys

# Installer pdfplumber
subprocess.check_call([sys.executable, "-m", "pip", "install", "pdfplumber", "--break-system-packages", "-q"])

import pdfplumber

try:
    with pdfplumber.open(r'c:\Users\HP\Downloads\mboumba-pakou-emmanuel__CV.pdf') as pdf:
        full_text = ''
        for page in pdf.pages:
            text = page.extract_text()
            if text:
                full_text += text + '\n'
        print(full_text)
except Exception as e:
    print(f'Erreur: {e}')
