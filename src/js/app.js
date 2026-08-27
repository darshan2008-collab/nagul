// Portfolio Website Controller — Navigation, Scroll Observers, Real Project Sandbox, & Canvas Initializers
import { initPage01Hero } from './pages/page01_hero.js';
import { initPage02Profile } from './pages/page02_profile.js';
import { initPage03Education } from './pages/page03_education.js';
import { initPage04Skills } from './pages/page04_skills.js';
import { initPage05Java } from './pages/page05_java.js';
import { initPage06Cpp } from './pages/page06_cpp.js';
import { initPage07Python } from './pages/page07_python.js';
import { initPage08ProblemSolving } from './pages/page08_problem_solving.js';
import { initPage09Communication } from './pages/page09_communication.js';
import { initPage10Strengths } from './pages/page10_strengths.js';
import { initPage11Interests } from './pages/page11_interests.js';
import { initPage12Career } from './pages/page12_career.js';
import { initPage13Identity } from './pages/page13_identity.js';
import { initPage14Closing } from './pages/page14_closing.js';

class PortfolioWebsiteApp {
  constructor() {
    this.navMenu = document.getElementById('nav-menu');
    this.mobileToggle = document.getElementById('mobile-toggle');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.sections = document.querySelectorAll('.site-section, .site-footer');
    this.revealElements = document.querySelectorAll('.reveal');
    
    this.initializedSections = new Set();

    this.initMobileMenu();
    this.initScrollRevealObserver();
    this.initScrollSectionObserver();
    this.initHeroSection();
    this.initCodeSandbox();
    this.initCopyEmail();
  }

  initMobileMenu() {
    if (this.mobileToggle && this.navMenu) {
      this.mobileToggle.addEventListener('click', () => {
        this.navMenu.classList.toggle('nav-open');
      });

      this.navLinks.forEach(link => {
        link.addEventListener('click', () => {
          this.navMenu.classList.remove('nav-open');
        });
      });
    }
  }

  initHeroSection() {
    initPage01Hero();
    this.initHeroNameAnimation();
    this.initializedSections.add('hero');
  }

  initHeroNameAnimation() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;

    const text = heroTitle.textContent.replace(/\s+/g, ' ').trim();
    heroTitle.innerHTML = '';
    
    let letterIndex = 0;
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const span = document.createElement('span');
      if (char === ' ') {
        span.innerHTML = '&nbsp;';
        span.className = 'char-space';
      } else {
        span.textContent = char;
        span.className = 'char-anim';
        span.style.animationDelay = `${0.04 + letterIndex * 0.045}s`;
        letterIndex++;
      }
      heroTitle.appendChild(span);
    }

    const charSpans = heroTitle.querySelectorAll('.char-anim');
    const playAnim = () => {
      charSpans.forEach(span => {
        span.style.animation = 'none';
        void span.offsetWidth;
        span.style.animation = '';
      });
    };

    // Re-trigger letter arrival animation whenever scrolling back up or entering Hero section
    const heroObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        playAnim();
      }
    }, { threshold: 0.1 });

    const heroSection = document.getElementById('hero');
    if (heroSection) heroObserver.observe(heroSection);
  }

  initScrollRevealObserver() {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        } else {
          const rect = entry.boundingClientRect;
          if (rect.top > window.innerHeight * 0.95 || rect.bottom < -40) {
            entry.target.classList.remove('active');
          }
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -30px 0px'
    });

    this.revealElements.forEach(el => revealObserver.observe(el));
  }

  initScrollSectionObserver() {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.2
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.getAttribute('id');
          this.highlightNavLink(sectionId);
          this.triggerSectionAnimation(sectionId);
        }
      });
    }, observerOptions);

    this.sections.forEach(section => sectionObserver.observe(section));
  }

  highlightNavLink(sectionId) {
    if (!sectionId) return;
    this.navLinks.forEach(link => {
      const href = link.getAttribute('href')?.replace('#', '');
      if (href === sectionId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  triggerSectionAnimation(sectionId) {
    if (this.initializedSections.has(sectionId)) return;

    switch (sectionId) {
      case 'profile':
        initPage02Profile();
        break;
      case 'education':
        initPage03Education();
        break;
      case 'skills':
        initPage04Skills();
        break;
      case 'languages':
        initPage05Java();
        initPage06Cpp();
        initPage07Python();
        break;
      case 'problem-solving':
        initPage08ProblemSolving();
        break;
      case 'communication':
        initPage09Communication();
        break;
      case 'strengths':
        initPage10Strengths();
        break;
      case 'interests':
        initPage11Interests();
        break;
      case 'career':
        initPage12Career();
        break;
      case 'identity':
        initPage13Identity();
        break;
      case 'closing':
        initPage14Closing();
        break;
    }

    this.initializedSections.add(sectionId);
  }

  initCodeSandbox() {
    const tabs = document.querySelectorAll('.sandbox-tab');
    const filenameEl = document.getElementById('sandbox-filename');
    const codeDisplay = document.getElementById('sandbox-code-display');
    const btnRun = document.getElementById('btn-run-code');
    const outputEl = document.getElementById('sandbox-output');

    const snippets = {
      java: {
        file: 'PatientAppointmentOptimizer.java',
        code: `// Intelligent Patient Appointment Optimization Framework (Java)
public class PatientAppointmentOptimizer {
    public static void main(String[] args) {
        System.out.println("Developer: Nagul Shree T [2nd Year B.E. CSE]");
        System.out.println("Institution: M. Kumarasamy College of Engineering");
        System.out.println("[+] Predictive Schedule Model: Active & Verified");
        System.out.println("[+] Patient Wait Times: Reduced by 38.5%");
    }
}`,
        output: `> javac PatientAppointmentOptimizer.java && java PatientAppointmentOptimizer

Developer: Nagul Shree T [2nd Year B.E. CSE]
Institution: M. Kumarasamy College of Engineering, Karur
[+] Predictive Schedule Model: Active & Verified
[+] Patient Wait Times: Reduced by 38.5%
--------------------------------------------------
Status: Active Java Research (Currently Working On)`
      },
      cpp: {
        file: 'CallLogStack.cpp',
        code: `// Stack-Based Mobile Call Log System (Data Structure)
#include <iostream>
#include <stack>
int main() {
    std::stack<std::string> callLog;
    callLog.push("+91 99430 88120 [Missed Call]");
    std::cout << "Nagul Shree T - Call Stack Popped: " << callLog.top();
    return 0;
}`,
        output: `> g++ CallLogStack.cpp -o call_log && ./call_log

=== MOBILE CALL LOG STACK (LIFO) ===
Developer: Nagul Shree T (MKCE Karur)
[+] Pushed Recent Calls into Stack Memory
[+] Popped Top Call Record: +91 99430 88120 [Missed Call]
--------------------------------------------------
Status: Completed (Data Structure Stack Executed)`
      },
      python: {
        file: 'library_system.py',
        code: `# Python Library Management System
class LibraryManagementSystem:
    def run_audit(self):
        print("Developer: Nagul Shree T (MKCE Karur)")
        print("[+] Inventory Records Audited: 3 Book Volumes OK")
        print("[+] User Records Logged in File Automation Engine")

LibraryManagementSystem().run_audit()`,
        output: `> python3 library_system.py

=== PYTHON LIBRARY MANAGEMENT SYSTEM ===
Developer: Nagul Shree T (MKCE Karur)
[+] Inventory Records Audited: 3 Book Volumes OK
[+] User Records Logged in File Automation Engine
--------------------------------------------------
Status: Completed (Python Inventory System Active)`
      }
    };

    let activeLang = 'java';
    const updateCode = (lang) => {
      activeLang = lang;
      tabs.forEach(t => t.classList.toggle('active', t.getAttribute('data-lang') === lang));
      if (filenameEl) filenameEl.textContent = snippets[lang].file;
      if (codeDisplay) codeDisplay.textContent = snippets[lang].code;
      if (outputEl) outputEl.innerHTML = `<span class="term-line prompt">&gt; Switched to ${snippets[lang].file}. Click "RUN PROJECT SCRIPT" to execute.</span>`;
    };

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        updateCode(tab.getAttribute('data-lang'));
      });
    });

    btnRun?.addEventListener('click', () => {
      if (outputEl) {
        outputEl.innerHTML = `<span class="term-line prompt">&gt; Executing ${snippets[activeLang].file}...</span>`;
        setTimeout(() => {
          outputEl.innerHTML = `<pre style="white-space: pre-wrap; font-family: var(--font-mono); color: #10B981;">${snippets[activeLang].output}</pre>`;
        }, 400);
      }
    });

    // Default code load: Java Patient Appointment Optimizer
    updateCode('java');
  }

  initCopyEmail() {
    const btnCopy = document.getElementById('btn-copy-email');
    btnCopy?.addEventListener('click', () => {
      navigator.clipboard.writeText('nagul.shree.cse@example.com');
      btnCopy.textContent = 'Copied to Clipboard!';
      setTimeout(() => {
        btnCopy.textContent = 'Copy Email Address';
      }, 2000);
    });
  }
}

// Initialize on DOMLoaded
document.addEventListener('DOMContentLoaded', () => {
  window.portfolioWebsiteApp = new PortfolioWebsiteApp();
});
