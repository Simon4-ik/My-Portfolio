import { ChangeDetectionStrategy, Component, signal, computed, effect, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

interface Project {
  id: string;
  title: string;
  description: string;
  category: 'agents' | 'vision' | 'apps';
  categoryLabel: string;
  tags: string[];
  icon: string;
  githubUrl?: string;
  liveUrl?: string;
}

interface SkillGroup {
  name: string;
  icon: string;
  skills: { name: string; level: number; info?: string }[];
}

interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  description: string;
  highlights: string[];
  icon: string;
  type: 'security' | 'startup' | 'education';
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [ReactiveFormsModule, MatIconModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private platformId = inject(PLATFORM_ID);

  // Core UI Signals
  isDarkMode = signal<boolean>(true);
  mobileMenuOpen = signal<boolean>(false);
  selectedProjectCategory = signal<string>('all');
  activeSection = signal<string>('home');
  imageError = signal<boolean>(false);

  handleImageError(): void {
    this.imageError.set(true);
  }

  // Contact Form Setup using Reactive Forms (No ngModel)
  contactForm = new FormGroup({
    name: new FormControl('', { validators: [Validators.required, Validators.minLength(2)], nonNullable: true }),
    email: new FormControl('', { validators: [Validators.required, Validators.email], nonNullable: true }),
    message: new FormControl('', { validators: [Validators.required, Validators.minLength(10)], nonNullable: true })
  });

  formSending = signal<boolean>(false);
  formSubmitted = signal<boolean>(false);

  // Dynamic Projects List
  projects: Project[] = [
    {
      id: 'jigar',
      title: 'JIGAR AI Assistant',
      description: 'A voice-controlled desktop AI assistant with real-time audio conversation and advanced computer vision. Integrates live screen and webcam streams using Python and the high-performance Gemini Live API for low-latency visual-auditory intelligence.',
      category: 'agents',
      categoryLabel: 'AI Agents',
      tags: ['Python', 'Gemini Live', 'Computer Vision', 'Webcam Stream'],
      icon: 'settings_voice',
      githubUrl: 'https://github.com/Simon4-ik/ai-assistant'
    },
    {
      id: 'signspeak',
      title: 'SignSpeak AI',
      description: 'An innovative AI-powered translation platform bridging the gap between deaf and hearing communities. Translates sign language from webcam streams to written text, and converts typed text back into dynamic 3D-visualized sign sequences in real time.',
      category: 'vision',
      categoryLabel: 'Computer Vision & ML',
      tags: ['TypeScript', 'TensorFlow', 'MediaPipe', 'WebRTC'],
      icon: 'gesture',
      githubUrl: 'https://github.com/Simon4-ik/SingSpeak-AI'
    },
    {
      id: 'onboarding',
      title: 'AI Onboarding Agent',
      description: 'An enterprise-grade agentic onboarding assistant built on top of IBM watsonx Orchestrate. Automates complex multi-step employee provisioning workflows, checks documentation compliance, sets up platform directory accounts, and triggers automated welcoming sequences.',
      category: 'agents',
      categoryLabel: 'AI Agents',
      tags: ['IBM watsonx', 'Orchestration', 'RPA', 'Flow Automation'],
      icon: 'badge',
      githubUrl: 'https://github.com/Simon4-ik/watsonx-onboarding'
    },
    {
      id: 'haydovchi',
      title: 'Haydovchi AI',
      description: 'A cutting-edge driving exam simulator designed for Uzbekistan\'s traffic rules. Features a fully modernized and updated theory question bank coupled with an AI-driven behavioral diagnostics engine that predicts passing rates and highlights learning vulnerabilities.',
      category: 'apps',
      categoryLabel: 'Web Applications',
      tags: ['Go', 'TypeScript', 'AI Diagnostics', 'Simulations'],
      icon: 'directions_car',
      githubUrl: 'https://github.com/Simon4-ik/Haydovchi-AI',
      liveUrl: 'https://haydovchi-ai.uz'
    }
  ];

  // Dynamic Skill Groups
  skillGroups: SkillGroup[] = [
    {
      name: 'AI & Machine Learning',
      icon: 'psychology',
      skills: [
        { name: 'TensorFlow & PyTorch', level: 85, info: 'Deep learning neural architectures & fine-tuning' },
        { name: 'Keras & scikit-learn', level: 90, info: 'Machine learning classifiers, regressions & pipelines' },
        { name: 'Computer Vision (CV)', level: 80, info: 'Object detection, gesture recognition & MediaPipe' },
        { name: 'RAG Systems', level: 85, info: 'Semantic searches, vector databases & knowledge bases' }
      ]
    },
    {
      name: 'Agentic Systems & LLMs',
      icon: 'smart_toy',
      skills: [
        { name: 'Gemini API & Live SDK', level: 92, info: 'Real-time multi-modal live audio & video streaming interactions' },
        { name: 'IBM watsonx Orchestrate', level: 88, info: 'Enterprise agent orchestration & skill building' },
        { name: 'Prompt Engineering', level: 95, info: 'System instructions, dynamic few-shot prompting & constraints' },
        { name: 'AI Workflows & Autonomy', level: 85, info: 'Multi-agent frameworks, tool usage & self-correction' }
      ]
    },
    {
      name: 'Core Engineering',
      icon: 'code',
      skills: [
        { name: 'Python', level: 92, info: 'Scripts, model training, computer vision, FastAPI & WebSockets' },
        { name: 'Go (Golang)', level: 80, info: 'Highly concurrent backends, microservices & simulation engines' },
        { name: 'TypeScript & JavaScript', level: 85, info: 'Responsive high-performance frontends & SPA logic' },
        { name: 'SQL & Database Design', level: 78, info: 'Relational databases, indexing & database optimization' }
      ]
    }
  ];

  // Dynamic Experiences
  experiences: ExperienceItem[] = [
    {
      period: '2025 - Present',
      role: 'Cybersecurity Red Team Self-Learner',
      organization: 'Offensive Security Labs',
      description: 'Dedicated focus on Red Team attacker methodologies, gaining defensive insights through understanding offensive vectors. Actively mastering vulnerability discovery, exploit analysis, and secure code audits.',
      highlights: [
        'Vulnerability discovery focusing on input sanitization vectors like Cross-Site Scripting (XSS) and Command Injection',
        'Reverse engineering application behavior and understanding security threat models',
        'Implementing secure coding practices by designing robust input validation and defensive server configurations'
      ],
      icon: 'terminal',
      type: 'security'
    },
    {
      period: '2025 - Present',
      role: 'Co-Founder & AI Architect',
      organization: 'Stealth AI Startup',
      description: 'Co-founding and building an AI-powered startup. Architecting multi-agent coordination schemes and turning core business value propositions into resilient, fully working codebases.',
      highlights: [
        'Designed custom LLM tool-calling pipelines to link commercial LLMs with live APIs securely',
        'Created high-fidelity interactive UI screens that translate sophisticated AI responses into clean user dashboards',
        'Configured scalable server proxies and API gateways to hide sensitive credentials and prompt instructions'
      ],
      icon: 'rocket_launch',
      type: 'startup'
    },
    {
      period: '2024 - Present',
      role: 'AI Specialist & Software Engineering Trainee',
      organization: 'Tomorrow School',
      description: 'Intense specialized program centered on cutting-edge AI architecture, agentic workflows, and rapid software delivery. Practiced collaborative agile methodology and hands-on rapid prototyping.',
      highlights: [
        'Mastered state-of-the-art agent engineering under industry mentors',
        'Shipped several production-ready prototypes leveraging multi-modal models',
        'Built full-stack capabilities with Go, Python, and frontend technologies'
      ],
      icon: 'school',
      type: 'education'
    },
    {
      period: '2021 - 2025',
      role: 'Bachelor of Computer Engineering',
      organization: 'Andijan State University',
      description: 'Rigorous academic studies in computer systems, microarchitectures, databases, algorithms, and mathematics. Focused thesis and projects around smart computing and artificial intelligence.',
      highlights: [
        'Developed a solid foundation in computer science mathematics, linear algebra, and statistics',
        'Conducted research on computer vision application in local industrial quality inspection pipelines',
        'Graduated with honors in technical engineering subjects'
      ],
      icon: 'workspace_premium',
      type: 'education'
    }
  ];

  // Computed Signal for Filtered Projects
  filteredProjects = computed(() => {
    const category = this.selectedProjectCategory();
    if (category === 'all') {
      return this.projects;
    }
    return this.projects.filter(p => p.category === category);
  });

  constructor() {
    // Sync theme class with document root
    effect(() => {
      if (isPlatformBrowser(this.platformId)) {
        const root = document.documentElement;
        if (this.isDarkMode()) {
          root.classList.add('dark');
        } else {
          root.classList.remove('dark');
        }
      }
    });

    // Detect browser scroll to update active menu item
    if (isPlatformBrowser(this.platformId)) {
      window.addEventListener('scroll', () => {
        this.updateActiveSection();
      });
    }
  }

  toggleTheme(): void {
    this.isDarkMode.update(dark => !dark);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update(open => !open);
  }

  setProjectCategory(category: string): void {
    this.selectedProjectCategory.set(category);
  }

  scrollTo(sectionId: string): void {
    this.mobileMenuOpen.set(false);
    if (isPlatformBrowser(this.platformId)) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        this.activeSection.set(sectionId);
      }
    }
  }

  onSubmitContact(): void {
    if (this.contactForm.valid) {
      this.formSending.set(true);

      // Simulate network request
      setTimeout(() => {
        this.formSending.set(false);
        this.formSubmitted.set(true);
        this.contactForm.reset();

        // Clear success message after 5 seconds
        setTimeout(() => {
          this.formSubmitted.set(false);
        }, 5000);
      }, 1500);
    } else {
      // Mark all as touched to display validation warnings
      this.contactForm.markAllAsTouched();
    }
  }

  private updateActiveSection(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
    const scrollPosition = window.scrollY + 160; // offset for sticky navbar + breathing room

    for (const section of sections) {
      const el = document.getElementById(section);
      if (el) {
        const top = el.offsetTop;
        const height = el.offsetHeight;

        if (scrollPosition >= top && scrollPosition < top + height) {
          this.activeSection.set(section);
          break;
        }
      }
    }
  }
}

