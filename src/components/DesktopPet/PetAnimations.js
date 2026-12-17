import gsap from "gsap";
import * as THREE from "three";
import { PET_STATES } from "./PetBehaviors";

export class PetAnimationController {
  constructor(modelGroup, baseY = 0) {
    this.model = modelGroup;
    this.baseY = baseY;
    this.activeTween = null;
    this.currentState = PET_STATES.IDLE;
    this.pointerLook = { x: 0, y: 0 };
  }

  killActive() {
    if (this.activeTween) {
      this.activeTween.kill();
      this.activeTween = null;
    }
  }

  setPointerLook(nx, ny) {
    this.pointerLook.x = nx;
    this.pointerLook.y = ny;
  }

  playState(state, onComplete) {
    if (!this.model) return;
    this.killActive();
    this.currentState = state;

    const m = this.model;
    const base = this.baseY;

    switch (state) {
      case PET_STATES.JUMPING: {
        const tl = gsap.timeline({ onComplete });
        tl.to(m.position, { y: base + 0.45, duration: 0.24, ease: "power2.out" })
          .to(m.rotation, { y: m.rotation.y + Math.PI * 2, duration: 0.48, ease: "power1.inOut" }, 0)
          .to(m.position, { y: base, duration: 0.28, ease: "bounce.out" }, 0.24);
        this.activeTween = tl;
        break;
      }

      case PET_STATES.SURPRISED: {
        const tl = gsap.timeline({ onComplete });
        tl.to(m.position, { y: base + 0.3, duration: 0.14, ease: "power3.out" })
          .to(m.rotation, { x: -0.25, duration: 0.14 }, 0)
          .to(m.position, { y: base, duration: 0.28, ease: "bounce.out" })
          .to(m.rotation, { x: 0, duration: 0.22 }, "-=0.2");
        this.activeTween = tl;
        break;
      }

      case PET_STATES.DANCING: {
        const tl = gsap.timeline({ onComplete });
        tl.to(m.rotation, { z: 0.22, duration: 0.16, yoyo: true, repeat: 5, ease: "sine.inOut" })
          .to(m.position, { y: base + 0.18, duration: 0.16, yoyo: true, repeat: 5, ease: "sine.inOut" }, 0)
          .to(m.rotation, { y: m.rotation.y + Math.PI * 2, duration: 0.96, ease: "none" }, 0)
          .to(m.rotation, { z: 0, duration: 0.15 });
        this.activeTween = tl;
        break;
      }

      case PET_STATES.ANGRY: {
        const tl = gsap.timeline({ onComplete });
        tl.to(m.rotation, { z: 0.18, duration: 0.06, yoyo: true, repeat: 7, ease: "power1.inOut" })
          .to(m.position, { x: 0.08, duration: 0.05, yoyo: true, repeat: 7 }, 0)
          .to(m.position, { x: 0, y: base, duration: 0.15 })
          .to(m.rotation, { z: 0, duration: 0.15 }, "<");
        this.activeTween = tl;
        break;
      }

      case PET_STATES.HAPPY: {
        const tl = gsap.timeline({ onComplete });
        tl.to(m.position, { y: base + 0.22, duration: 0.18, yoyo: true, repeat: 3, ease: "power2.out" })
          .to(m.rotation, { z: 0.12, duration: 0.18, yoyo: true, repeat: 3 }, 0)
          .to(m.rotation, { z: 0, duration: 0.12 });
        this.activeTween = tl;
        break;
      }

      case PET_STATES.CURIOUS: {
        const dir = Math.random() > 0.5 ? 1 : -1;
        const tl = gsap.timeline({ onComplete });
        tl.to(m.rotation, { y: dir * 0.55, z: dir * 0.14, duration: 0.35, ease: "power2.out" })
          .to(m.rotation, { y: -dir * 0.45, z: -dir * 0.1, duration: 0.45, ease: "sine.inOut" })
          .to(m.rotation, { y: 0, z: 0, duration: 0.3, ease: "power2.out" });
        this.activeTween = tl;
        break;
      }

      case PET_STATES.CRAZY: {
        const tl = gsap.timeline({ onComplete });
        tl.to(m.rotation, { y: m.rotation.y + Math.PI * 4, duration: 0.75, ease: "power2.inOut" })
          .to(m.position, { y: base + 0.38, duration: 0.18, yoyo: true, repeat: 3, ease: "power1.inOut" }, 0)
          .to(m.rotation, { z: 0.25, duration: 0.12, yoyo: true, repeat: 5 }, 0)
          .to(m.rotation, { z: 0, duration: 0.15 });
        this.activeTween = tl;
        break;
      }

      case PET_STATES.SLEEPING: {
        const tl = gsap.timeline();
        tl.to(m.rotation, { x: 0.28, z: 0.12, duration: 0.5, ease: "power2.out" })
          .to(m.position, { y: base - 0.08, duration: 0.5, ease: "power2.out" }, 0);
        this.activeTween = tl;
        break;
      }

      case PET_STATES.FALLING: {
        const tl = gsap.timeline({ onComplete });
        tl.to(m.position, { y: base, duration: 0.45, ease: "bounce.out" })
          .to(m.rotation, { x: 0, z: 0, duration: 0.35, ease: "power2.out" }, 0);
        this.activeTween = tl;
        break;
      }

      case PET_STATES.IDLE:
      default: {
        gsap.to(m.position, { x: 0, y: base, duration: 0.3, ease: "power2.out" });
        gsap.to(m.rotation, { x: 0, z: 0, duration: 0.3, ease: "power2.out" });
        break;
      }
    }
  }

  updateFrame(elapsed, isHovered, isDragging) {
    if (!this.model) return;

    if (isDragging) {
      this.model.rotation.z = Math.sin(elapsed * 14) * 0.12;
      return;
    }

    if (this.currentState === PET_STATES.IDLE) {
      // Subtle floating / breathing + actively monitor cursor
      this.model.position.y = this.baseY + Math.sin(elapsed * 2.1) * 0.045;
      const targetYaw = this.pointerLook.x * (isHovered ? 0.95 : 0.78);
      const targetPitch = -this.pointerLook.y * (isHovered ? 0.35 : 0.25);
      this.model.rotation.y = THREE.MathUtils.lerp(this.model.rotation.y, targetYaw, 0.14);
      this.model.rotation.x = THREE.MathUtils.lerp(this.model.rotation.x, targetPitch, 0.14);
    } else if (this.currentState === PET_STATES.SLEEPING) {
      // Gentle slow breathing while asleep
      this.model.position.y = this.baseY - 0.08 + Math.sin(elapsed * 1.2) * 0.015;
    }
  }

  dispose() {
    this.killActive();
  }
}
