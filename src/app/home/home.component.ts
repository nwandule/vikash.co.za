import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import emailjs from '@emailjs/browser';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ NgIf, FormsModule,RouterModule

  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.less'
})
export class HomeComponent {
 title = 'vikash_freelancing';
  
  isLoading = false;
  emailStatus: 'success' | 'error' | null = null;
  name: string = '';
  phone: string = '';
  message: string = '';

  scrollTo(sectionId: string, event?: Event): void {
    if (event) event.preventDefault();

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    const navbarCollapse = document.querySelector('.navbar-collapse');
    if (navbarCollapse?.classList.contains('show')) {
      navbarCollapse.classList.remove('show');
    }
  }


  async sendEmail(e: Event) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
  
    this.isLoading = true;
    this.emailStatus = null;
  
    try {
      await emailjs.sendForm(
        "service_phziubq", // Your EmailJS Service ID
        "template_7l7gqwj", // Your EmailJS Template ID
        form,
        "PpgXNnn8oNlpNlV_w" // Your EmailJS Public Key
      );
      this.emailStatus = 'success';
      form.reset();
      // Clear form data
      this.name = '';
      this.phone = '';
      this.message = '';
    } catch (error) {
      console.error("EmailJS Error:", error);
      this.emailStatus = 'error';
    } finally {
      this.isLoading = false;
      setTimeout(() => {
        this.emailStatus = null;
      }, 2000);
    }
  }
}
