/* KMS Seminar Series: academic speaker invitation banner.
   Load this script on /seminars/ after the existing page markup. */
(()=>{
  if(document.querySelector('#kms-speaker-invitation')) return;
  const main=document.querySelector('main');
  if(!main) return;
  const style=document.createElement('style');
  style.textContent=`
  #kms-speaker-invitation{position:relative;margin:0 auto 24px;padding:26px 30px;border:1px solid #b9e7e1;border-left:5px solid #0cb6a6;border-radius:16px;background:linear-gradient(115deg,#f0fbfa,#f5f8ff);box-shadow:0 8px 28px #0d355a12;color:#152c4b;max-width:1160px}
  #kms-speaker-invitation .kms-invite-grid{display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap}
  #kms-speaker-invitation .kms-invite-label{font-size:12px;letter-spacing:.15em;text-transform:uppercase;color:#087f80;font-weight:800}
  #kms-speaker-invitation h2{font:normal clamp(23px,3vw,32px)/1.2 Georgia,serif;margin:8px 0 10px;color:#112b4a}
  #kms-speaker-invitation p{font-size:15px;line-height:1.7;color:#536680;margin:0;max-width:770px}
  #kms-speaker-invitation a.kms-invite-button{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;background:#123e66;color:white;text-decoration:none;border-radius:9px;padding:13px 18px;font-weight:750;font-size:14px}
  #kms-speaker-invitation a.kms-invite-button:hover{background:#0b7d82}
  #kms-speaker-invitation a.kms-invite-button:focus-visible{outline:3px solid #f7b84f;outline-offset:3px}
  #kms-speaker-invitation .kms-email{display:inline-block;margin-top:12px;font-size:14px;font-weight:700;color:#0b6e83;overflow-wrap:anywhere}
  @media(max-width:640px){#kms-speaker-invitation{margin:0 16px 20px;padding:22px}#kms-speaker-invitation a.kms-invite-button{width:100%}}
  `;
  document.head.appendChild(style);
  const banner=document.createElement('section');
  banner.id='kms-speaker-invitation';
  banner.setAttribute('aria-labelledby','kms-speaker-invitation-title');
  banner.innerHTML=`<div class="kms-invite-grid"><div><div class="kms-invite-label">Invitation to researchers and scholars</div><h2 id="kms-speaker-invitation-title">Share your research with the KMS Seminar Series</h2><p>Are you a mathematician, researcher or scholar interested in presenting your work? We welcome proposals for research talks and academic presentations that encourage mathematical exchange and collaboration. Contact us to discuss a possible seminar.</p><a class="kms-email" href="mailto:kurdish.math.soc@gmail.com">kurdish.math.soc@gmail.com</a></div><a class="kms-invite-button" href="mailto:kurdish.math.soc@gmail.com?subject=KMS%20Seminar%20Series%20-%20Speaker%20Proposal">Propose a seminar &rarr;</a></div>`;
  // Place above the seminar page content, without altering the existing 24 records.
  main.insertBefore(banner,main.firstChild);
})();
