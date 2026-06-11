import { Directive, ElementRef, HostListener, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appGlassmorphism]',
  standalone: true
})
export class GlassmorphismDirective implements OnInit {
  @Input() interactive: boolean = true;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit(): void {
    // Add default glassmorphism styling classes
    const element = this.el.nativeElement as HTMLElement;
    
    // Apply default classes
    element.classList.add('glass-card');
    
    // Apply transitions
    element.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
  }

  @HostListener('mouseenter') onMouseEnter() {
    if (!this.interactive) return;
    const element = this.el.nativeElement as HTMLElement;
    
    // Scale up slightly and add intense shadow/glow on hover
    this.renderer.setStyle(element, 'transform', 'translateY(-4px) scale(1.008)');
    this.renderer.setStyle(element, 'box-shadow', '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)');
    
    // Light border highlight
    this.renderer.addClass(element, 'border-indigo-500/30');
    this.renderer.removeClass(element, 'border-white/20');
    this.renderer.removeClass(element, 'border-slate-800/20');
  }

  @HostListener('mouseleave') onMouseLeave() {
    if (!this.interactive) return;
    const element = this.el.nativeElement as HTMLElement;
    
    // Reset back to original
    this.renderer.setStyle(element, 'transform', 'translateY(0) scale(1)');
    this.renderer.setStyle(element, 'box-shadow', 'none');
    
    this.renderer.removeClass(element, 'border-indigo-500/30');
    this.renderer.addClass(element, 'border-white/20');
    this.renderer.addClass(element, 'border-slate-800/20');
  }
}
