import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import emailjs from '@emailjs/browser'

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {

  isSending = false;
  successMessage = '';
  errorMessage = '';

  // Add your EmailJS details here
  private serviceID = 'service_7ecpd2j';
  private templateID = 'template_x63eidu';
  private publicKey = 'ebvK0kQQsbwdR5BvZ';

  async sendEnquiry(form: HTMLFormElement) {

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    this.isSending = true;
    this.successMessage = '';
    this.errorMessage = '';

    const formData = new FormData(form);

    const templateParams = {
      user_name: formData.get('user_name'),
      user_email: formData.get('user_email'),
      user_phone: formData.get('user_phone'),
      user_service: formData.get('user_service'),
      message: formData.get('message')
    };

    try {
      await emailjs.send(
        this.serviceID,
        this.templateID,
        templateParams,
        { publicKey: this.publicKey }
      );

      this.successMessage =
        'Thank you! Your enquiry has been sent successfully.';

      form.reset();

    } catch (error) {
      console.error('Email sending failed:', error);
      this.errorMessage =
        'Unable to send your enquiry. Please try again.';

    } finally {
      this.isSending = false;
    }
  }

}
