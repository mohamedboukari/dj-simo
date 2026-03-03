import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(request: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const { name, email, phone, eventType, message } = await request.json();

    const emailTemplate = `
      <!DOCTYPE html>
      <html lang="fr">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>DJ Simo - Nouvelle Demande de Devis</title>
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f8fafc;
          }
          
          .container {
            max-width: 600px;
            margin: 0 auto;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          }
          
          .header {
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            padding: 40px 20px;
            text-align: center;
            color: white;
          }
          
          .header h1 {
            font-size: 2.2rem;
            font-weight: 800;
            margin-bottom: 10px;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
          }
          
          .header p {
            font-size: 1.1rem;
            opacity: 0.9;
          }
          
          .content {
            background: white;
            padding: 40px;
            margin: 20px;
            border-radius: 15px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          }
          
          .greeting {
            font-size: 1.2rem;
            color: #2d3748;
            margin-bottom: 25px;
            font-weight: 600;
          }
          
          .details {
            background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
            padding: 25px;
            border-radius: 12px;
            margin: 25px 0;
            border-left: 5px solid #667eea;
          }
          
          .detail-item {
            display: flex;
            margin-bottom: 15px;
            align-items: flex-start;
          }
          
          .detail-label {
            font-weight: 700;
            color: #2d3748;
            min-width: 120px;
            display: inline-block;
          }
          
          .detail-value {
            color: #4a5568;
            flex: 1;
          }
          
          .message-section {
            background: #f7fafc;
            padding: 20px;
            border-radius: 10px;
            margin: 20px 0;
            border: 1px solid #e2e8f0;
          }
          
          .message-section h3 {
            color: #2d3748;
            margin-bottom: 10px;
            font-size: 1.1rem;
          }
          
          .message-text {
            color: #4a5568;
            line-height: 1.7;
            font-style: italic;
          }
          
          .footer {
            background: linear-gradient(135deg, #4c1d95 0%, #1e1b4b 100%);
            padding: 30px 20px;
            text-align: center;
            color: white;
          }
          
          .footer p {
            margin-bottom: 10px;
            opacity: 0.9;
          }
          
          .social-links {
            margin-top: 20px;
          }
          
          .btn {
            display: inline-block;
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            color: white;
            padding: 12px 25px;
            text-decoration: none;
            border-radius: 25px;
            font-weight: 600;
            margin: 10px 5px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            transition: transform 0.2s;
          }
          
          .btn:hover {
            transform: translateY(-2px);
          }
          
          .urgent {
            background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
            color: white;
            padding: 15px;
            border-radius: 10px;
            text-align: center;
            margin: 20px 0;
            font-weight: 600;
          }
          
          @media (max-width: 600px) {
            .container {
              margin: 5px;
              border-radius: 10px;
            }
            
            .header {
              padding: 25px 15px;
            }
            
            .header h1 {
              font-size: 1.5rem;
              margin-bottom: 8px;
            }
            
            .header p {
              font-size: 0.95rem;
            }
            
            .content {
              padding: 20px 15px;
              margin: 10px;
              border-radius: 10px;
            }
            
            .greeting {
              font-size: 1.1rem;
              margin-bottom: 20px;
            }
            
            .details {
              padding: 20px 15px;
              margin: 20px 0;
            }
            
            .detail-item {
              flex-direction: column;
              margin-bottom: 12px;
            }
            
            .detail-label {
              min-width: auto;
              margin-bottom: 3px;
              font-size: 0.9rem;
            }
            
            .detail-value {
              font-size: 0.9rem;
              padding-left: 0;
            }
            
            .message-section {
              padding: 15px;
              margin: 15px 0;
            }
            
            .message-section h3 {
              font-size: 1rem;
            }
            
            .message-text {
              font-size: 0.9rem;
            }
            
            .btn {
              display: block;
              width: 100%;
              max-width: 280px;
              margin: 8px auto;
              padding: 15px 20px;
              font-size: 0.95rem;
              text-align: center;
              box-sizing: border-box;
            }
            
            .urgent {
              padding: 12px;
              margin: 15px 0;
              font-size: 0.9rem;
            }
            
            .footer {
              padding: 25px 15px;
            }
            
            .footer p {
              font-size: 0.85rem;
              margin-bottom: 8px;
            }
          }
          
          @media (max-width: 480px) {
            .container {
              margin: 2px;
              border-radius: 8px;
            }
            
            .header {
              padding: 20px 10px;
            }
            
            .header h1 {
              font-size: 1.3rem;
            }
            
            .content {
              padding: 15px 10px;
              margin: 8px;
            }
            
            .details {
              padding: 15px 10px;
            }
            
            .detail-label {
              font-size: 0.85rem;
            }
            
            .detail-value {
              font-size: 0.85rem;
            }
            
            .btn {
              padding: 12px 15px;
              font-size: 0.9rem;
            }
            
            .footer {
              padding: 20px 10px;
            }
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎵 DJ SIMO 🎵</h1>
            <p>Nouvelle Demande de Devis Reçue</p>
          </div>
          
          <div class="content">
            <div class="greeting">
              Bonjour Sabri,
            </div>
            
            <p>Vous avez reçu une nouvelle demande de devis pour vos services de DJ ! 🎉</p>
            
            <div class="urgent">
              ⚡ Réponse rapide recommandée pour maximiser vos chances de décrocher ce contrat !
            </div>
            
            <div class="details">
              <div class="detail-item">
                <span class="detail-label">👤 Nom :</span>
                <span class="detail-value">${name || 'Non spécifié'}</span>
              </div>
              
              <div class="detail-item">
                <span class="detail-label">📧 Email :</span>
                <span class="detail-value">${email || 'Non spécifié'}</span>
              </div>
              
              <div class="detail-item">
                <span class="detail-label">📱 Téléphone :</span>
                <span class="detail-value">${phone || 'Non spécifié'}</span>
              </div>
              
              <div class="detail-item">
                <span class="detail-label">🎉 Type d'événement :</span>
                <span class="detail-value">${eventType || 'Non spécifié'}</span>
              </div>
            </div>
            
            ${
              message
                ? `
              <div class="message-section">
                <h3>💬 Message du client :</h3>
                <div class="message-text">"${message}"</div>
              </div>
            `
                : ''
            }
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="tel:${phone}" class="btn">📞 Appeler le client</a>
              <a href="mailto:${email}" class="btn">📧 Répondre par email</a>
            </div>
    
             <p style="color: #666; font-size: 0.9rem; margin-top: 25px;">
              💡 <strong>Conseil :</strong> Répondez rapidement avec un devis personnalisé pour augmenter vos chances de succès !
            </p>
          </div>
          
          <div class="footer">
            <p><strong>DJ SIMO - EI ZAGHDOUDI SABRI</strong></p>
            <p>📍 Vosges, Territoire de Belfort, Doubs, Alsace</p>
            <p>📞 06.35.40.88.71 | 📧 djsimoz@outlook.fr</p>
            
            <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.2);">
              <p style="font-size: 0.8rem; opacity: 0.8;">
                Cet email a été généré automatiquement par votre site web.
              </p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    const data = await resend.emails.send({
      from: 'DJ Simo <onboarding@resend.dev>',
      to: ['zaghdoudisabri17@gmail.com'],
      subject: `🎵 Nouvelle demande de devis - ${eventType || 'Événement'} - ${name || 'Client'}`,
      html: emailTemplate,
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
