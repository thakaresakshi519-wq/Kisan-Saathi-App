import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

interface CertificateData {
    farmerName: string;
    certificateTitle: string;
    issuer: string;
    completionDate: string;
    certificateId: string;
    color: string;
    isVerified: boolean;
}

export const generateCertificatePDF = async (data: CertificateData) => {
    const {
        farmerName,
        certificateTitle,
        issuer,
        completionDate,
        certificateId,
        color,
        isVerified
    } = data;

    const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
        <style>
          body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f0f0f0;
          }
          .certificate {
            width: 100%;
            height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .outer-border {
            width: 85%;
            height: 85%;
            padding: 20px;
            border: 15px solid ${color};
            background-color: white;
            box-sizing: border-box;
            position: relative;
          }
          .inner-border {
            width: 100%;
            height: 100%;
            border: 2px solid ${color}40;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-around;
            padding: 40px;
            box-sizing: border-box;
          }
          .header {
            text-align: center;
          }
          .app-logo {
            font-size: 24px;
            font-weight: 800;
            color: #2E7D32;
            margin-bottom: 5px;
          }
          .cert-title {
            font-size: 32px;
            font-weight: 900;
            letter-spacing: 3px;
            color: #333;
            margin-top: 10px;
          }
          .sub-title {
            font-size: 16px;
            color: #666;
            margin-top: 20px;
          }
          .farmer-name {
            font-size: 48px;
            font-weight: 700;
            font-style: italic;
            color: #1A237E;
            margin: 20px 0;
            border-bottom: 2px solid ${color};
            padding: 0 40px;
          }
          .congrats {
            font-size: 14px;
            color: #666;
            text-align: center;
            max-width: 80%;
          }
          .program-title {
            font-size: 28px;
            font-weight: 800;
            color: ${color};
            margin: 15px 0;
          }
          .footer {
            width: 100%;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            margin-top: 40px;
          }
          .footer-item {
            text-align: center;
            flex: 1;
          }
          .footer-label {
            font-size: 10px;
            color: #999;
            font-weight: 700;
            text-transform: uppercase;
          }
          .footer-value {
            font-size: 14px;
            font-weight: 700;
            color: #333;
            margin-top: 5px;
          }
          .seal-container {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .verified-seal {
            width: 60px;
            height: 60px;
            border-radius: 30px;
            background-color: #2E7D3215;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 5px;
          }
          .seal-text {
            font-size: 8px;
            font-weight: 900;
            color: #2E7D32;
          }
          .cert-id {
            position: absolute;
            bottom: 15px;
            font-size: 10px;
            color: #bbb;
            font-family: monospace;
          }
          .disclaimer {
            font-size: 9px;
            color: #ccc;
            margin-top: 20px;
            font-style: italic;
            text-align: center;
          }
        </style>
      </head>
      <body>
        <div class="certificate">
          <div class="outer-border">
            <div class="inner-border">
              <div class="header">
                <div class="app-logo">🌱 KISAN SAATHI</div>
                <div class="cert-title">CERTIFICATE OF COMPLETION</div>
              </div>

              <div class="sub-title">THIS IS TO CERTIFY THAT</div>
              <div class="farmer-name">${farmerName}</div>

              <div class="congrats">
                HAS SUCCESSFULLY COMPLETED THE REQUIREMENTS FOR THE PROFESSIONAL LEARNING PROGRAM
              </div>

              <div class="program-title">${certificateTitle}</div>

              <div class="footer">
                <div class="footer-item">
                  <div class="header" style="height: 40px; border-bottom: 1px solid #333; margin-bottom: 5px;"></div>
                  <div class="footer-label">Lead Instructor</div>
                </div>

                <div class="seal-container">
                  ${isVerified ? `
                    <div class="verified-seal">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="#2E7D32">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                    </div>
                    <div class="seal-text">GOVT VERIFIED</div>
                  ` : ''}
                </div>

                <div class="footer-item">
                  <div class="footer-value" style="margin-bottom: 0;">${completionDate}</div>
                  <div class="footer-label">Issue Date</div>
                </div>
              </div>

              <div class="disclaimer">
                This is a system-generated certificate issued by Kisan Saathi for learning completion.
              </div>

              <div class="cert-id">Certificate ID: ${certificateId}</div>
            </div>
          </div>
        </div>
      </body>
    </html>
    `;

    try {
        const { uri } = await Print.printToFileAsync({ html: htmlContent });
        return uri;
    } catch (e) {
        console.error('PDF Generation failed', e);
        throw e;
    }
};

export const shareCertificate = async (uri: string) => {
    if (!(await Sharing.isAvailableAsync())) {
        alert("Sharing is not available on this device");
        return;
    }
    await Sharing.shareAsync(uri);
};
