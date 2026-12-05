const form = document.querySelector('#contact-form');
const submitButton = form.querySelector('button[type="submit"]');
const status = form.querySelector('.form-status');
const emailLink = document.querySelector('#contact-email');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const details = new FormData(form);
  const enquiry = [
    'NEXGINOD Technologies — Project enquiry',
    '',
    `Name: ${details.get('name')}`,
    `Email: ${details.get('email')}`,
    `Mobile: ${details.get('mobile').trim()}`,
    `Company: ${details.get('company')}`,
    `Service: ${details.get('service')}`,
    '',
    'Project details:',
    details.get('message'),
  ].join('\r\n');

  const subject = encodeURIComponent('NEXGINOD Technologies — Project enquiry');
  const body = encodeURIComponent(enquiry.replace(/\r?\n/g, '\r\n'));
  const draftLink = document.createElement('a');
  draftLink.href = `${emailLink.href}?subject=${subject}&body=${body}`;
  draftLink.textContent = 'open the prefilled draft';
  status.replaceChildren('If your email app didn’t open, ', draftLink, ' or use the email address above.');
  draftLink.click();
});

submitButton.disabled = false;
