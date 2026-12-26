(() => {
  const liveServer = ['http://127.0.0.1:5500', 'http://localhost:5500'].includes(location.origin)
  for (const form of document.querySelectorAll('form[data-enquiry]')) {
    const status = form.querySelector('[role="status"]')
    const button = form.querySelector('[type="submit"]')
    const phone = form.elements.phone
    const emailLink = document.querySelector('[data-email-form="#' + form.id + '"]')
    let emailMode = false
    const originalLabel = button.firstChild.textContent
    const initialStatus = status.textContent
    const cancel = document.createElement('button')
    if (emailLink) {
      cancel.type = 'button'
      cancel.hidden = true
      cancel.textContent = 'Back to site visit'
      cancel.style.cssText = 'border:0;background:none;text-decoration:underline;cursor:pointer;color:#164e34;padding:10px'
      cancel.onclick = () => {
        if (!button.disabled) {
          setEmailMode(false)
          status.textContent = initialStatus
          if (!initialStatus) status.classList.remove('on')
        }
      }
      status.after(cancel)
    }
    function setEmailMode(enabled) {
      emailMode = enabled
      button.firstChild.textContent = enabled ? 'Send enquiry ' : originalLabel
      if (emailLink) {
        form.elements.message.required = enabled
        const label = form.elements.message.labels[0].querySelector('span')
        if (label.dataset.optional !== undefined) label.hidden = enabled
        else label.textContent = enabled ? 'Message' : 'Message (optional)'
        cancel.hidden = !enabled
      }
    }
    emailLink?.addEventListener('click', event => {
      if (event.target.closest('#copyMail') || button.disabled) return
      event.preventDefault()
      setEmailMode(true)
      status.textContent = 'Write your message and enter your contact details to send an email.'
      status.classList.add('on')
      form.scrollIntoView({ block: 'center' })
      form.elements.message.focus({ preventScroll: true })
    })
    document.querySelectorAll('a[href="#visit"], a[href="#enquire"], a[href="#enquiry-form"]').forEach(link => {
      link.addEventListener('click', () => {
        if (emailMode && !button.disabled) {
          cancel.click()
        }
      })
    })
    phone.addEventListener('input', () => phone.setCustomValidity(''))
    form.addEventListener('submit', async event => {
      event.preventDefault()
      if (button.disabled) return
      const digits = phone.value.replace(/[\s-]/g, '').replace(/^(?:\+?91|0)(?=\d{10}$)/, '')
      phone.setCustomValidity(/^[6-9]\d{9}$/.test(digits) ? '' : 'Enter a valid 10-digit Indian mobile number.')
      if (!form.reportValidity()) return
      const data = new FormData(form)
      data.set('phone', digits)
      data.set('source', emailMode ? 'Email enquiry' : form.dataset.enquiry)
      if (form.dataset.project) data.set('project', form.dataset.project)
      button.disabled = true
      status.classList.add('on')
      status.textContent = 'Sending your enquiry…'
      try {
        const response = await fetch(liveServer ? 'http://127.0.0.1:18750/send-enquiry.php' : form.action, {
          method: 'POST', body: data, headers: { 'X-Upvan-Form': '1' },
          signal: window.AbortSignal?.timeout?.(45000)
        })
        if (!response.headers.get('content-type')?.includes('application/json')) {
          status.textContent = 'Email requires PHP hosting. Please call or WhatsApp us.'
          return
        }
        const result = await response.json()
        if (response.ok && result.sent === true) {
          form.reset()
          setEmailMode(false)
          status.textContent = 'Thank you! Your enquiry has been sent.'
        } else {
          status.textContent = result.message || 'Unable to send. Please try again or call us.'
        }
      } catch {
        status.textContent = liveServer
          ? 'Cannot confirm delivery. Check the local PHP server on port 18750.'
          : 'Could not confirm delivery. Please call or WhatsApp us.'
      } finally {
        button.disabled = false
      }
    })
  }
})()
