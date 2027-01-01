import {
  Component,
  OnDestroy,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { CsConcept } from '../../../data/cs-fundamentals-data';
import { VoiceNarratorService } from '../../../core/services/voice-narrator.service';
import {
  CS_VISUAL_PRESETS,
  CsNodeSpec,
  CsVisualPreset,
  WrapChip,
} from '../../../data/cs-visual-presets';

interface ProcState {
  id: string;
  rem: number;
  zone: 'queue' | 'cpu' | 'done';
  color: string;
}

interface GanttSlice {
  pid: string;
  start: number;
  end: number;
  color: string;
}

interface CsSimStep {
  badge: string;
  title: string;
  desc: string;
  narration: string;
  // OS Round Robin fields
  time?: number;
  procs?: ProcState[];
  gantt?: GanttSlice[];
  // Device stage fields (Networks / DBMS / OOP / other OS)
  activeNode?: number;
  pillLabel?: string;
  wrapChips?: WrapChip[];
}

@Component({
  selector: 'dsa-cs-visual-simulator',
  standalone: true,
  styleUrl: './cs-visual-simulator.component.css',
  template: `
    <div class="cs-sim-wrap">
      <!-- Basics First card (always shown before visual!) -->
      <div class="cs-basics-card">
        <span class="cs-basics-kicker">BASICS FIRST</span>
        <p>{{ basicsText() }}</p>
      </div>

      <!-- Clean Relatable Hardware & Visual Stage -->
      <div class="cs-stage-shell" [attr.data-subject]="concept().subject">
        <!-- Top Header Bar -->
        <div class="cs-win-bar">
          <div class="cs-win-left">
            <span class="cs-win-badge">{{ windowBadge() }}</span>
            <div class="cs-win-title-block">
              <span class="cs-win-title">{{ windowTitle() }}</span>
              <small class="cs-win-sub">{{ stageHint() }}</small>
            </div>
          </div>
          <div class="cs-win-controls">
            <button type="button" class="cs-ctrl primary" [class.running]="isPlaying()" (click)="togglePlay()">
              {{ isPlaying() ? '⏸ Pause' : '▶ Play + Voice' }}
            </button>
            <div class="cs-speed-group" role="group" aria-label="Voice narration speed">
              @for (s of voiceSpeeds; track s) {
                <button
                  type="button"
                  class="cs-speed-btn"
                  [class.active]="narrator.speed() === s"
                  (click)="setSpeed(s)"
                >
                  {{ s }}x
                </button>
              }
            </div>
            <button type="button" class="cs-ctrl" (click)="reset()" title="Reset simulation">↺</button>
            <button
              type="button"
              class="cs-ctrl voice"
              [class.on]="narrator.voiceOn()"
              (click)="toggleVoice()"
              [attr.aria-label]="narrator.voiceOn() ? 'Mute voice' : 'Unmute voice'"
            >
              {{ narrator.voiceOn() ? '🔊' : '🔇' }}
            </button>
          </div>
        </div>

        <!-- MODE 1: OS ROUND ROBIN 3D CPU SCHEDULING + REAL HARDWARE ICONS + GANTT -->
        @if (isRoundRobin()) {
          <div class="rr-arena">
            <div class="rr-meta-row">
              <span class="rr-chip">Quantum: <strong>q = 2ms</strong></span>
              <span class="rr-chip">Clock: <strong>t = {{ currentStep().time ?? 0 }}ms</strong></span>
              <span class="rr-chip">Algorithm: <strong>Round Robin (Preemptive)</strong></span>
            </div>

            <div class="rr-lanes">
              <!-- Ready Queue Tray -->
              <div class="rr-lane">
                <div class="rr-lane-head">
                  <svg class="rr-hw-icon" viewBox="0 0 36 22" aria-hidden="true">
                    <rect x="2" y="3" width="32" height="14" rx="2" fill="#334155" stroke="#64748b" />
                    <rect x="6" y="6" width="5" height="8" rx="1" fill="#38bdf8" />
                    <rect x="13" y="6" width="5" height="8" rx="1" fill="#38bdf8" />
                    <rect x="20" y="6" width="5" height="8" rx="1" fill="#38bdf8" />
                    <rect x="27" y="6" width="4" height="8" rx="1" fill="#38bdf8" />
                    <rect x="6" y="17" width="3" height="3" fill="#fbbf24" />
                    <rect x="12" y="17" width="3" height="3" fill="#fbbf24" />
                    <rect x="18" y="17" width="3" height="3" fill="#fbbf24" />
                    <rect x="24" y="17" width="3" height="3" fill="#fbbf24" />
                  </svg>
                  <span class="rr-lane-label">READY QUEUE (RAM FIFO)</span>
                </div>
                <div class="rr-cubes-row">
                  @for (p of queueProcs(); track p.id) {
                    <div class="cs-3d-cube" [style.--cube-front]="p.color">
                      <strong>{{ p.id }}</strong>
                      <small>{{ p.rem }}ms</small>
                    </div>
                  } @empty {
                    <span class="rr-empty">empty</span>
                  }
                </div>
              </div>

              <!-- CPU Core Chamber -->
              <div class="rr-lane cpu">
                <div class="rr-lane-head">
                  <svg class="rr-hw-icon" viewBox="0 0 28 28" aria-hidden="true">
                    <line x1="8" y1="1" x2="8" y2="5" stroke="#fbbf24" stroke-width="2" />
                    <line x1="14" y1="1" x2="14" y2="5" stroke="#fbbf24" stroke-width="2" />
                    <line x1="20" y1="1" x2="20" y2="5" stroke="#fbbf24" stroke-width="2" />
                    <line x1="8" y1="23" x2="8" y2="27" stroke="#fbbf24" stroke-width="2" />
                    <line x1="14" y1="23" x2="14" y2="27" stroke="#fbbf24" stroke-width="2" />
                    <line x1="20" y1="23" x2="20" y2="27" stroke="#fbbf24" stroke-width="2" />
                    <rect x="5" y="5" width="18" height="18" rx="3" fill="#475569" stroke="#f59e0b" stroke-width="1.5" />
                    <rect x="9" y="9" width="10" height="10" rx="1.5" fill="#f59e0b" />
                  </svg>
                  <span class="rr-lane-label">CPU CORE (EXECUTING)</span>
                </div>
                <div class="rr-cubes-row center">
                  @for (p of cpuProcs(); track p.id) {
                    <div class="cs-3d-cube active" [style.--cube-front]="p.color">
                      <strong>{{ p.id }}</strong>
                      <small>{{ p.rem }}ms left</small>
                    </div>
                  } @empty {
                    <span class="rr-empty">idle</span>
                  }
                </div>
              </div>

              <!-- Completed Tray -->
              <div class="rr-lane done">
                <div class="rr-lane-head">
                  <svg class="rr-hw-icon" viewBox="0 0 28 24" aria-hidden="true">
                    <rect x="2" y="3" width="24" height="18" rx="3" fill="#1e293b" stroke="#10b981" stroke-width="1.5" />
                    <path d="M9 12.5 L12.5 16 L19 9" fill="none" stroke="#34d399" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                  <span class="rr-lane-label">COMPLETED</span>
                </div>
                <div class="rr-cubes-row">
                  @for (p of doneProcs(); track p.id) {
                    <div class="cs-3d-cube done">
                      <strong>{{ p.id }}</strong>
                      <small>done ✓</small>
                    </div>
                  } @empty {
                    <span class="rr-empty">none yet</span>
                  }
                </div>
              </div>
            </div>

            <!-- Live Gantt Chart building underneath -->
            <div class="gantt-wrap">
              <div class="gantt-head">
                <span>LIVE GANTT CHART</span>
                <span class="gantt-scale">0ms → 14ms</span>
              </div>
              <div class="gantt-track">
                @for (sl of currentStep().gantt ?? []; track sl.start + sl.pid) {
                  <div
                    class="gantt-slice"
                    [style.background]="sl.color"
                    [style.flex]="sl.end - sl.start"
                    [title]="sl.pid + ': ' + sl.start + 'ms – ' + sl.end + 'ms'"
                  >
                    <strong>{{ sl.pid }}</strong>
                    <small>{{ sl.start }}–{{ sl.end }}</small>
                  </div>
                }
              </div>
            </div>
          </div>
        }

        <!-- MODE 2: REAL PHOTO BACKGROUND EXPLAINER (DBMS & NETWORKS) -->
        @else if (isPhotoMode()) {
          <div class="real-photo-stage">
            <img
              class="real-photo-bg"
              [src]="photoUrl()"
              [alt]="windowTitle()"
              loading="eager"
            />
            <div class="real-photo-scrim" aria-hidden="true"></div>

            <div class="real-photo-content">
              <div class="real-photo-top">
                <span class="real-photo-pill">{{ activeNodeLabel() }}</span>
                <span class="real-photo-step-tag">Step {{ stepIndex() + 1 }} of {{ steps().length }}</span>
              </div>

              <div class="real-photo-body">
                <h4 class="real-photo-heading">{{ currentStep().title }}</h4>
                <p class="real-photo-desc">{{ currentStep().desc }}</p>

                <div class="real-photo-chips">
                  @for (chip of currentStep().wrapChips ?? []; track chip.label + $index) {
                    <span class="wrap-chip" [attr.data-tone]="chip.tone">{{ chip.label }}</span>
                  }
                </div>
              </div>

              <div class="real-photo-tabs" role="tablist" aria-label="Concept steps">
                @for (s of steps(); track $index; let si = $index) {
                  <button
                    type="button"
                    role="tab"
                    class="real-photo-tab"
                    [class.active]="stepIndex() === si"
                    [class.done]="stepIndex() > si"
                    [attr.aria-selected]="stepIndex() === si"
                    (click)="jumpToStep(si)"
                  >
                    <em>{{ si + 1 }}</em>
                    <span>{{ subjectNodes()[si]?.title ?? s.badge }}</span>
                  </button>
                }
              </div>
            </div>
          </div>
        }

        <!-- MODE 3: OS TOPIC-SPECIFIC HARDWARE SVG STAGE -->
        @else {
          <div class="hw-arena">
            <div
              class="hw-cards-grid"
              [style.gridTemplateColumns]="'repeat(' + subjectNodes().length + ', minmax(0, 1fr))'"
            >
              @for (node of subjectNodes(); track node.title; let ni = $index) {
                <button
                  type="button"
                  class="hw-card"
                  [class.active]="activeNodeIndex() === ni"
                  [class.visited]="activeNodeIndex() > ni"
                  (click)="jumpToNode(ni)"
                >
                  <div class="hw-art" aria-hidden="true">
                    @switch (node.art) {
                      @case ('laptop') {
                        <svg viewBox="0 0 88 58">
                          <rect x="16" y="8" width="56" height="36" rx="4" fill="#64748b" />
                          <rect x="20" y="12" width="48" height="28" rx="2" fill="#60a5fa" />
                          <rect x="24" y="16" width="22" height="4" rx="1" fill="#dbeafe" opacity="0.85" />
                          <rect x="24" y="23" width="38" height="3" rx="1" fill="#93c5fd" opacity="0.7" />
                          <rect x="24" y="29" width="30" height="3" rx="1" fill="#93c5fd" opacity="0.6" />
                          <path d="M6 45 H82 L76 52 H12 Z" fill="#94a3b8" />
                          <rect x="37" y="45" width="14" height="2.5" rx="1" fill="#475569" />
                        </svg>
                      }
                      @case ('switch') {
                        <svg viewBox="0 0 88 58">
                          <polygon points="8,24 22,15 80,15 66,24" fill="#64748b" />
                          <rect x="8" y="24" width="66" height="20" rx="2" fill="#334155" stroke="#475569" />
                          <polygon points="74,24 80,15 80,35 74,44" fill="#1e293b" />
                          <rect x="15" y="30" width="6" height="7" rx="1" fill="#0f172a" />
                          <rect x="24" y="30" width="6" height="7" rx="1" fill="#0f172a" />
                          <rect x="33" y="30" width="6" height="7" rx="1" fill="#0f172a" />
                          <rect x="42" y="30" width="6" height="7" rx="1" fill="#0f172a" />
                          <rect x="51" y="30" width="6" height="7" rx="1" fill="#0f172a" />
                          <rect x="60" y="30" width="6" height="7" rx="1" fill="#0f172a" />
                          <circle cx="18" cy="27.5" r="1.4" fill="#34d399" />
                          <circle cx="27" cy="27.5" r="1.4" fill="#34d399" />
                          <circle cx="36" cy="27.5" r="1.4" fill="#34d399" />
                          <circle cx="45" cy="27.5" r="1.4" fill="#fbbf24" />
                          <circle cx="54" cy="27.5" r="1.4" fill="#34d399" />
                          <circle cx="63" cy="27.5" r="1.4" fill="#34d399" />
                        </svg>
                      }
                      @case ('router') {
                        <svg viewBox="0 0 88 58">
                          <rect x="24" y="7" width="4" height="22" rx="2" fill="#94a3b8" transform="rotate(-10 26 29)" />
                          <rect x="60" y="7" width="4" height="22" rx="2" fill="#94a3b8" transform="rotate(10 62 29)" />
                          <circle cx="22.5" cy="7" r="2.2" fill="#34d399" />
                          <circle cx="65.5" cy="7" r="2.2" fill="#34d399" />
                          <rect x="13" y="29" width="62" height="17" rx="4" fill="#475569" stroke="#64748b" />
                          <rect x="18" y="46" width="8" height="4" rx="1" fill="#334155" />
                          <rect x="62" y="46" width="8" height="4" rx="1" fill="#334155" />
                          <circle cx="25" cy="37.5" r="2.3" fill="#34d399" />
                          <circle cx="34" cy="37.5" r="2.3" fill="#34d399" />
                          <circle cx="43" cy="37.5" r="2.3" fill="#fbbf24" />
                          <rect x="52" y="35.5" width="16" height="4" rx="2" fill="#1e293b" />
                        </svg>
                      }
                      @case ('server') {
                        <svg viewBox="0 0 88 58">
                          <rect x="20" y="6" width="48" height="13" rx="3" fill="#475569" stroke="#64748b" />
                          <rect x="25" y="10" width="24" height="5" rx="1.5" fill="#1e293b" />
                          <circle cx="56" cy="12.5" r="2" fill="#34d399" />
                          <circle cx="62" cy="12.5" r="2" fill="#38bdf8" />

                          <rect x="20" y="22.5" width="48" height="13" rx="3" fill="#475569" stroke="#64748b" />
                          <rect x="25" y="26.5" width="24" height="5" rx="1.5" fill="#1e293b" />
                          <circle cx="56" cy="29" r="2" fill="#34d399" />
                          <circle cx="62" cy="29" r="2" fill="#fbbf24" />

                          <rect x="20" y="39" width="48" height="13" rx="3" fill="#475569" stroke="#64748b" />
                          <rect x="25" y="43" width="24" height="5" rx="1.5" fill="#1e293b" />
                          <circle cx="56" cy="45.5" r="2" fill="#34d399" />
                          <circle cx="62" cy="45.5" r="2" fill="#38bdf8" />
                        </svg>
                      }
                      @case ('terminal') {
                        <svg viewBox="0 0 88 58">
                          <rect x="14" y="8" width="60" height="42" rx="5" fill="#1e293b" stroke="#64748b" stroke-width="1.5" />
                          <rect x="14" y="8" width="60" height="10" rx="4" fill="#334155" />
                          <circle cx="21" cy="13" r="2" fill="#ef4444" />
                          <circle cx="28" cy="13" r="2" fill="#f59e0b" />
                          <circle cx="35" cy="13" r="2" fill="#10b981" />
                          <path d="M23 26 L29 30 L23 34" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
                          <rect x="33" y="28.5" width="24" height="3.2" rx="1.5" fill="#a78bfa" />
                          <rect x="23" y="38.5" width="38" height="3" rx="1.5" fill="#64748b" />
                        </svg>
                      }
                      @case ('lock') {
                        <svg viewBox="0 0 88 58">
                          <path d="M32 26 V19 A12 12 0 0 1 56 19 V26" fill="none" stroke="#94a3b8" stroke-width="5" stroke-linecap="round" />
                          <rect x="24" y="25" width="40" height="26" rx="5" fill="#475569" stroke="#f59e0b" stroke-width="1.6" />
                          <circle cx="44" cy="36" r="4" fill="#fbbf24" />
                          <rect x="42" y="39" width="4" height="7" rx="1.5" fill="#fbbf24" />
                        </svg>
                      }
                      @case ('ram') {
                        <svg viewBox="0 0 88 58">
                          <rect x="8" y="16" width="72" height="24" rx="3" fill="#0f766e" stroke="#2dd4bf" stroke-width="1.4" />
                          <rect x="14" y="21" width="11" height="14" rx="1.5" fill="#1e293b" />
                          <rect x="29" y="21" width="11" height="14" rx="1.5" fill="#1e293b" />
                          <rect x="44" y="21" width="11" height="14" rx="1.5" fill="#f59e0b" />
                          <rect x="59" y="21" width="11" height="14" rx="1.5" fill="#1e293b" />
                          <rect x="14" y="40" width="5" height="6" fill="#fbbf24" />
                          <rect x="23" y="40" width="5" height="6" fill="#fbbf24" />
                          <rect x="32" y="40" width="5" height="6" fill="#fbbf24" />
                          <rect x="47" y="40" width="5" height="6" fill="#fbbf24" />
                          <rect x="56" y="40" width="5" height="6" fill="#fbbf24" />
                          <rect x="65" y="40" width="5" height="6" fill="#fbbf24" />
                        </svg>
                      }
                      @case ('wal') {
                        <svg viewBox="0 0 88 58">
                          <rect x="20" y="7" width="48" height="44" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="1.4" />
                          <rect x="27" y="15" width="34" height="4" rx="1.5" fill="#34d399" />
                          <rect x="27" y="23" width="28" height="3.5" rx="1.5" fill="#60a5fa" />
                          <rect x="27" y="31" width="32" height="3.5" rx="1.5" fill="#fbbf24" />
                          <rect x="27" y="39" width="20" height="3.5" rx="1.5" fill="#94a3b8" />
                        </svg>
                      }
                      @case ('disk') {
                        <svg viewBox="0 0 88 58">
                          <ellipse cx="44" cy="15" rx="25" ry="7" fill="#60a5fa" />
                          <path d="M19 15 V41 A25 7 0 0 0 69 41 V15" fill="#334155" stroke="#64748b" stroke-width="1.4" />
                          <ellipse cx="44" cy="24" rx="25" ry="6.5" fill="none" stroke="#64748b" stroke-width="1.3" />
                          <ellipse cx="44" cy="33" rx="25" ry="6.5" fill="none" stroke="#64748b" stroke-width="1.3" />
                          <ellipse cx="44" cy="15" rx="25" ry="7" fill="#60a5fa" opacity="0.92" />
                          <circle cx="58" cy="38" r="2.2" fill="#34d399" />
                        </svg>
                      }
                      @case ('blueprint') {
                        <svg viewBox="0 0 88 58">
                          <rect x="18" y="7" width="52" height="44" rx="4" fill="#1d4ed8" stroke="#60a5fa" stroke-width="1.4" />
                          <line x1="18" y1="19" x2="70" y2="19" stroke="#93c5fd" stroke-width="1" opacity="0.45" />
                          <line x1="18" y1="31" x2="70" y2="31" stroke="#93c5fd" stroke-width="1" opacity="0.45" />
                          <line x1="36" y1="7" x2="36" y2="51" stroke="#93c5fd" stroke-width="1" opacity="0.45" />
                          <rect x="25" y="12" width="38" height="4" rx="1.5" fill="#dbeafe" />
                          <rect x="25" y="23" width="24" height="4" rx="1.5" fill="#bfdbfe" />
                          <rect x="25" y="35" width="32" height="4" rx="1.5" fill="#93c5fd" />
                          <rect x="25" y="43" width="18" height="3.5" rx="1.5" fill="#6ee7b7" />
                        </svg>
                      }
                      @case ('heap') {
                        <svg viewBox="0 0 88 58">
                          <rect x="16" y="10" width="56" height="38" rx="6" fill="#334155" stroke="#a78bfa" stroke-width="1.6" />
                          <rect x="23" y="17" width="18" height="9" rx="2" fill="#6c7ff2" />
                          <rect x="45" y="17" width="20" height="9" rx="2" fill="#38bdf8" />
                          <rect x="23" y="31" width="42" height="10" rx="2" fill="#1e293b" stroke="#64748b" />
                          <circle cx="30" cy="36" r="2.2" fill="#34d399" />
                          <rect x="36" y="34.5" width="22" height="3" rx="1.5" fill="#cbd5e1" />
                        </svg>
                      }
                      @case ('vtable') {
                        <svg viewBox="0 0 88 58">
                          <rect x="14" y="10" width="24" height="38" rx="3" fill="#334155" stroke="#64748b" />
                          <rect x="50" y="10" width="24" height="38" rx="3" fill="#1e293b" stroke="#f59e0b" />
                          <path d="M38 22 H48" stroke="#fbbf24" stroke-width="2.2" />
                          <polygon points="46,18 52,22 46,26" fill="#fbbf24" />
                          <path d="M38 36 H48" stroke="#34d399" stroke-width="2.2" />
                          <polygon points="46,32 52,36 46,40" fill="#34d399" />
                          <rect x="19" y="18" width="14" height="7" rx="1.5" fill="#60a5fa" />
                          <rect x="19" y="32" width="14" height="7" rx="1.5" fill="#a78bfa" />
                          <rect x="55" y="18" width="14" height="7" rx="1.5" fill="#fbbf24" />
                          <rect x="55" y="32" width="14" height="7" rx="1.5" fill="#34d399" />
                        </svg>
                      }
                      @case ('cpu') {
                        <svg viewBox="0 0 88 58">
                          <line x1="31" y1="5" x2="31" y2="12" stroke="#fbbf24" stroke-width="2.4" />
                          <line x1="44" y1="5" x2="44" y2="12" stroke="#fbbf24" stroke-width="2.4" />
                          <line x1="57" y1="5" x2="57" y2="12" stroke="#fbbf24" stroke-width="2.4" />
                          <line x1="31" y1="46" x2="31" y2="53" stroke="#fbbf24" stroke-width="2.4" />
                          <line x1="44" y1="46" x2="44" y2="53" stroke="#fbbf24" stroke-width="2.4" />
                          <line x1="57" y1="46" x2="57" y2="53" stroke="#fbbf24" stroke-width="2.4" />
                          <line x1="17" y1="22" x2="24" y2="22" stroke="#fbbf24" stroke-width="2.4" />
                          <line x1="17" y1="36" x2="24" y2="36" stroke="#fbbf24" stroke-width="2.4" />
                          <line x1="64" y1="22" x2="71" y2="22" stroke="#fbbf24" stroke-width="2.4" />
                          <line x1="64" y1="36" x2="71" y2="36" stroke="#fbbf24" stroke-width="2.4" />
                          <rect x="24" y="12" width="40" height="34" rx="5" fill="#475569" stroke="#94a3b8" stroke-width="1.5" />
                          <rect x="31" y="19" width="26" height="20" rx="3" fill="#1e293b" stroke="#f59e0b" stroke-width="1.5" />
                          <rect x="36" y="24" width="7" height="10" rx="1.2" fill="#f59e0b" />
                          <rect x="45" y="24" width="7" height="10" rx="1.2" fill="#60a5fa" />
                        </svg>
                      }
                      @case ('folder') {
                        <svg viewBox="0 0 88 58">
                          <path d="M14 14 H36 L42 20 H74 V47 H14 Z" fill="#f59e0b" />
                          <rect x="14" y="22" width="60" height="26" rx="3" fill="#fbbf24" />
                          <rect x="24" y="29" width="28" height="4" rx="1.5" fill="#78350f" opacity="0.55" />
                          <rect x="24" y="37" width="18" height="3.5" rx="1.5" fill="#78350f" opacity="0.4" />
                        </svg>
                      }
                      @case ('inode') {
                        <svg viewBox="0 0 88 58">
                          <rect x="20" y="7" width="48" height="44" rx="5" fill="#1e293b" stroke="#38bdf8" stroke-width="1.6" />
                          <rect x="20" y="7" width="48" height="11" rx="4" fill="#0284c7" />
                          <rect x="28" y="11" width="22" height="3.2" rx="1.5" fill="#e0f2fe" />
                          <rect x="27" y="24" width="14" height="4" rx="1.5" fill="#fbbf24" />
                          <rect x="44" y="24" width="17" height="4" rx="1.5" fill="#64748b" />
                          <rect x="27" y="32" width="34" height="3.5" rx="1.5" fill="#34d399" />
                          <rect x="27" y="40" width="28" height="3.5" rx="1.5" fill="#94a3b8" />
                        </svg>
                      }
                      @case ('table') {
                        <svg viewBox="0 0 88 58">
                          <rect x="14" y="9" width="60" height="40" rx="4" fill="#1e293b" stroke="#60a5fa" stroke-width="1.5" />
                          <rect x="14" y="9" width="60" height="10" rx="3" fill="#2563eb" />
                          <line x1="14" y1="29" x2="74" y2="29" stroke="#475569" stroke-width="1.3" />
                          <line x1="14" y1="39" x2="74" y2="39" stroke="#475569" stroke-width="1.3" />
                          <line x1="34" y1="19" x2="34" y2="49" stroke="#475569" stroke-width="1.3" />
                          <line x1="54" y1="19" x2="54" y2="49" stroke="#475569" stroke-width="1.3" />
                        </svg>
                      }
                      @case ('btree') {
                        <svg viewBox="0 0 88 58">
                          <line x1="44" y1="19" x2="22" y2="36" stroke="#64748b" stroke-width="2" />
                          <line x1="44" y1="19" x2="44" y2="36" stroke="#f59e0b" stroke-width="2.2" />
                          <line x1="44" y1="19" x2="66" y2="36" stroke="#64748b" stroke-width="2" />
                          <rect x="30" y="7" width="28" height="13" rx="3" fill="#3b82f6" />
                          <rect x="12" y="36" width="20" height="13" rx="3" fill="#334155" stroke="#64748b" />
                          <rect x="34" y="36" width="20" height="13" rx="3" fill="#f59e0b" />
                          <rect x="56" y="36" width="20" height="13" rx="3" fill="#334155" stroke="#64748b" />
                        </svg>
                      }
                      @case ('key') {
                        <svg viewBox="0 0 88 58">
                          <circle cx="30" cy="29" r="13" fill="none" stroke="#fbbf24" stroke-width="5" />
                          <circle cx="30" cy="29" r="4" fill="#0f172a" />
                          <rect x="42" y="26.5" width="32" height="5" rx="2" fill="#fbbf24" />
                          <rect x="58" y="31" width="4.5" height="9" rx="1" fill="#fbbf24" />
                          <rect x="66" y="31" width="4.5" height="12" rx="1" fill="#fbbf24" />
                        </svg>
                      }
                      @case ('shield') {
                        <svg viewBox="0 0 88 58">
                          <path d="M44 6 L68 15 V30 C68 42 56 50 44 54 C32 50 20 42 20 30 V15 Z" fill="#1e293b" stroke="#10b981" stroke-width="2.2" />
                          <path d="M34 30 L41 37 L55 22" fill="none" stroke="#34d399" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                      }
                      @case ('dns') {
                        <svg viewBox="0 0 88 58">
                          <circle cx="44" cy="29" r="19" fill="#1e293b" stroke="#38bdf8" stroke-width="2" />
                          <ellipse cx="44" cy="29" rx="9" ry="19" fill="none" stroke="#38bdf8" stroke-width="1.4" />
                          <line x1="25" y1="29" x2="63" y2="29" stroke="#38bdf8" stroke-width="1.4" />
                          <rect x="27" y="22" width="34" height="13" rx="3" fill="#0284c7" />
                          <rect x="33" y="26.5" width="22" height="4" rx="1.5" fill="#ffffff" />
                        </svg>
                      }
                      @case ('globe') {
                        <svg viewBox="0 0 88 58">
                          <circle cx="44" cy="29" r="20" fill="#1d4ed8" stroke="#60a5fa" stroke-width="2" />
                          <ellipse cx="44" cy="29" rx="10" ry="20" fill="none" stroke="#93c5fd" stroke-width="1.6" />
                          <line x1="24" y1="29" x2="64" y2="29" stroke="#93c5fd" stroke-width="1.6" />
                          <line x1="27" y1="19" x2="61" y2="19" stroke="#93c5fd" stroke-width="1.3" opacity="0.7" />
                          <line x1="27" y1="39" x2="61" y2="39" stroke="#93c5fd" stroke-width="1.3" opacity="0.7" />
                        </svg>
                      }
                      @case ('boot') {
                        <svg viewBox="0 0 88 58">
                          <circle cx="44" cy="30" r="19" fill="#1e293b" stroke="#34d399" stroke-width="2.2" />
                          <path d="M35 20 A13 13 0 1 0 53 20" fill="none" stroke="#34d399" stroke-width="3.6" stroke-linecap="round" />
                          <line x1="44" y1="14" x2="44" y2="28" stroke="#34d399" stroke-width="3.6" stroke-linecap="round" />
                        </svg>
                      }
                      @case ('raid') {
                        <svg viewBox="0 0 88 58">
                          <rect x="12" y="12" width="19" height="34" rx="3" fill="#334155" stroke="#60a5fa" stroke-width="1.4" />
                          <rect x="34.5" y="12" width="19" height="34" rx="3" fill="#334155" stroke="#34d399" stroke-width="1.4" />
                          <rect x="57" y="12" width="19" height="34" rx="3" fill="#334155" stroke="#fbbf24" stroke-width="1.4" />
                          <circle cx="21.5" cy="40" r="2.2" fill="#60a5fa" />
                          <circle cx="44" cy="40" r="2.2" fill="#34d399" />
                          <circle cx="66.5" cy="40" r="2.2" fill="#fbbf24" />
                        </svg>
                      }
                      @case ('pipe') {
                        <svg viewBox="0 0 88 58">
                          <rect x="12" y="21" width="64" height="16" rx="4" fill="#334155" stroke="#38bdf8" stroke-width="1.6" />
                          <rect x="10" y="17" width="8" height="24" rx="2" fill="#475569" />
                          <rect x="70" y="17" width="8" height="24" rx="2" fill="#475569" />
                          <rect x="24" y="26" width="12" height="6" rx="2" fill="#fbbf24" />
                          <rect x="42" y="26" width="12" height="6" rx="2" fill="#34d399" />
                          <rect x="58" y="26" width="8" height="6" rx="2" fill="#60a5fa" />
                        </svg>
                      }
                      @case ('stack') {
                        <svg viewBox="0 0 88 58">
                          <rect x="22" y="38" width="44" height="10" rx="2.5" fill="#3b82f6" />
                          <rect x="22" y="25" width="44" height="10" rx="2.5" fill="#8b5cf6" />
                          <rect x="22" y="12" width="44" height="10" rx="2.5" fill="#f59e0b" />
                        </svg>
                      }
                      @case ('gc') {
                        <svg viewBox="0 0 88 58">
                          <rect x="28" y="19" width="32" height="31" rx="4" fill="#334155" stroke="#34d399" stroke-width="1.8" />
                          <rect x="23" y="13" width="42" height="6" rx="2" fill="#475569" />
                          <rect x="37" y="8" width="14" height="5" rx="2" fill="#34d399" />
                          <line x1="37" y1="26" x2="37" y2="43" stroke="#94a3b8" stroke-width="2" />
                          <line x1="44" y1="26" x2="44" y2="43" stroke="#94a3b8" stroke-width="2" />
                          <line x1="51" y1="26" x2="51" y2="43" stroke="#94a3b8" stroke-width="2" />
                        </svg>
                      }
                      @case ('alert') {
                        <svg viewBox="0 0 88 58">
                          <polygon points="44,7 72,50 16,50" fill="#451a03" stroke="#f59e0b" stroke-width="2.4" stroke-linejoin="round" />
                          <rect x="41.5" y="21" width="5" height="16" rx="2" fill="#fbbf24" />
                          <circle cx="44" cy="43" r="2.8" fill="#fbbf24" />
                        </svg>
                      }
                      @case ('copy') {
                        <svg viewBox="0 0 88 58">
                          <rect x="22" y="16" width="30" height="34" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="1.6" />
                          <rect x="36" y="8" width="30" height="34" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8" />
                          <rect x="43" y="17" width="16" height="4" rx="1.5" fill="#60a5fa" />
                          <rect x="43" y="25" width="12" height="3.5" rx="1.5" fill="#94a3b8" />
                        </svg>
                      }
                      @case ('cloud') {
                        <svg viewBox="0 0 88 58">
                          <path d="M24 42 H66 A11 11 0 0 0 65 20 A16 16 0 0 0 34 17 A12 12 0 0 0 24 42 Z" fill="#1e3a8a" stroke="#60a5fa" stroke-width="2" />
                          <circle cx="38" cy="31" r="3" fill="#38bdf8" />
                          <circle cx="50" cy="31" r="3" fill="#34d399" />
                        </svg>
                      }
                      @case ('lb') {
                        <svg viewBox="0 0 88 58">
                          <line x1="25" y1="29" x2="62" y2="14" stroke="#34d399" stroke-width="2" />
                          <line x1="25" y1="29" x2="62" y2="29" stroke="#fbbf24" stroke-width="2" />
                          <line x1="25" y1="29" x2="62" y2="44" stroke="#60a5fa" stroke-width="2" />
                          <rect x="12" y="20" width="22" height="18" rx="4" fill="#4f46e5" />
                          <rect x="58" y="8" width="18" height="11" rx="2.5" fill="#334155" stroke="#34d399" />
                          <rect x="58" y="23.5" width="18" height="11" rx="2.5" fill="#334155" stroke="#fbbf24" />
                          <rect x="58" y="39" width="18" height="11" rx="2.5" fill="#334155" stroke="#60a5fa" />
                        </svg>
                      }
                      @case ('vpn') {
                        <svg viewBox="0 0 88 58">
                          <rect x="12" y="20" width="64" height="18" rx="9" fill="#0f172a" stroke="#10b981" stroke-width="2" />
                          <path d="M38 28 V24 A6 6 0 0 1 50 24 V28" fill="none" stroke="#34d399" stroke-width="2.6" />
                          <rect x="35" y="27" width="18" height="13" rx="3" fill="#10b981" />
                        </svg>
                      }
                      @case ('clock') {
                        <svg viewBox="0 0 88 58">
                          <circle cx="44" cy="29" r="19" fill="#1e293b" stroke="#fbbf24" stroke-width="2.4" />
                          <line x1="44" y1="29" x2="44" y2="16" stroke="#fde68a" stroke-width="3" stroke-linecap="round" />
                          <line x1="44" y1="29" x2="54" y2="33" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" />
                          <circle cx="44" cy="29" r="2.6" fill="#fbbf24" />
                        </svg>
                      }
                      @case ('chart') {
                        <svg viewBox="0 0 88 58">
                          <line x1="16" y1="47" x2="72" y2="47" stroke="#64748b" stroke-width="2" />
                          <rect x="21" y="33" width="10" height="14" rx="2" fill="#3b82f6" />
                          <rect x="36" y="24" width="10" height="23" rx="2" fill="#8b5cf6" />
                          <rect x="51" y="14" width="10" height="33" rx="2" fill="#10b981" />
                          <rect x="64" y="28" width="6" height="19" rx="2" fill="#f59e0b" />
                        </svg>
                      }
                      @case ('fork') {
                        <svg viewBox="0 0 88 58">
                          <line x1="44" y1="16" x2="44" y2="28" stroke="#94a3b8" stroke-width="2.4" />
                          <line x1="44" y1="28" x2="26" y2="42" stroke="#60a5fa" stroke-width="2.4" />
                          <line x1="44" y1="28" x2="62" y2="42" stroke="#34d399" stroke-width="2.4" />
                          <circle cx="44" cy="14" r="6.5" fill="#fbbf24" />
                          <circle cx="26" cy="43" r="6.5" fill="#60a5fa" />
                          <circle cx="62" cy="43" r="6.5" fill="#34d399" />
                        </svg>
                      }
                      @case ('deadlock') {
                        <svg viewBox="0 0 88 58">
                          <circle cx="28" cy="29" r="10" fill="#1e293b" stroke="#f59e0b" stroke-width="2.2" />
                          <circle cx="60" cy="29" r="10" fill="#1e293b" stroke="#ef4444" stroke-width="2.2" />
                          <path d="M36 22 Q44 12 52 22" fill="none" stroke="#fbbf24" stroke-width="2.2" />
                          <path d="M52 36 Q44 46 36 36" fill="none" stroke="#ef4444" stroke-width="2.2" />
                        </svg>
                      }
                      @case ('cache') {
                        <svg viewBox="0 0 88 58">
                          <rect x="20" y="10" width="48" height="38" rx="6" fill="#0f766e" stroke="#2dd4bf" stroke-width="1.8" />
                          <path d="M47 16 L34 31 H44 L40 43 L54 27 H44 Z" fill="#fde047" />
                        </svg>
                      }
                      @default {
                        <svg viewBox="0 0 88 58">
                          <rect x="16" y="9" width="56" height="40" rx="5" fill="#334155" stroke="#64748b" stroke-width="1.5" />
                          <rect x="16" y="9" width="56" height="10" rx="4" fill="#475569" />
                          <circle cx="24" cy="14" r="2" fill="#38bdf8" />
                          <circle cx="31" cy="14" r="2" fill="#34d399" />
                          <rect x="24" y="26" width="40" height="5" rx="1.5" fill="#6c7ff2" />
                          <rect x="24" y="35" width="28" height="4" rx="1.5" fill="#94a3b8" />
                        </svg>
                      }
                    }
                  </div>
                  <strong>{{ node.title }}</strong>
                  <small>{{ node.sub }}</small>
                </button>
              }
            </div>

            <!-- Traveling Amber Packet / Payload Pill under the Active Device -->
            <div class="hw-pill-track" aria-hidden="true">
              <div class="hw-pill-lane"></div>
              <div class="hw-travel-pill" [style.left.%]="pillPercent()">
                {{ currentStep().pillLabel || 'Data' }}
              </div>
            </div>

            <!-- Live Encapsulation / State Wrapper Box (just like the reference!) -->
            <div class="hw-wrap-section">
              <span class="hw-wrap-heading">{{ wrapHeading() }}</span>
              <div class="hw-wrap-tray">
                @for (chip of currentStep().wrapChips ?? []; track chip.label + $index) {
                  <span class="wrap-chip" [attr.data-tone]="chip.tone">
                    {{ chip.label }}
                  </span>
                }
              </div>
            </div>
          </div>
        }

        <!-- Amber Left-Border Live Explanation Strip (hidden in photo mode since text sits cleanly over photo) -->
        @if (!isPhotoMode()) {
          <div class="cs-explain-box" [class.speaking]="isSpeakingHere()" aria-live="polite">
            <strong>
              @if (isSpeakingHere()) {
                <span class="cs-voice-dot" aria-hidden="true"></span>
              }
              {{ currentStep().title }}
            </strong>
            <p>{{ currentStep().desc }}</p>
          </div>
        }

        <!-- Clean Matching Back / Next Step / Counter Footer -->
        <div class="cs-footer-nav">
          <button
            type="button"
            class="cs-nav-btn back"
            (click)="prev()"
            [disabled]="stepIndex() <= 0"
          >
            Back
          </button>
          <button
            type="button"
            class="cs-nav-btn next"
            (click)="next()"
            [disabled]="stepIndex() >= steps().length - 1"
          >
            {{ stepIndex() >= steps().length - 1 ? 'Done ✓' : 'Next step' }}
          </button>
          <span class="cs-step-ratio">{{ stepIndex() + 1 }} / {{ steps().length }}</span>
        </div>
      </div>
    </div>
  `,
})
export class CsVisualSimulatorComponent implements OnDestroy {
  readonly concept = input.required<CsConcept>();

  protected readonly narrator = inject(VoiceNarratorService);
  protected readonly voiceSpeeds = [0.75, 1, 1.25];

  protected readonly stepIndex = signal<number>(0);
  protected readonly isPlaying = signal<boolean>(false);
  protected readonly isSpeakingHere = signal<boolean>(false);

  private timer: ReturnType<typeof setTimeout> | null = null;
  private runToken = 0;

  protected readonly isRoundRobin = computed(
    () => this.concept().id === 'os-cpu-scheduling',
  );

  protected readonly isPhotoMode = computed(() => {
    const s = this.concept().subject;
    return s === 'dbms' || s === 'networks';
  });

  protected readonly photoUrl = computed(() => {
    const id = this.concept().id;
    const dbmsServer = new Set([
      'dbms-acid', 'dbms-recovery-wal', 'dbms-sharding-replication', 'dbms-locking-2pl', 'dbms-concurrency',
    ]);
    const dbmsSchema = new Set([
      'dbms-vs-rdbms', 'dbms-keys', 'dbms-normalization', 'dbms-er-cardinality', 'dbms-functional-dependency', 'dbms-architecture',
    ]);
    const dbmsIndex = new Set([
      'dbms-indexing', 'dbms-query-execution', 'dbms-oltp-olap', 'dbms-sql-nosql',
    ]);
    const netRack = new Set([
      'net-osi-model', 'net-devices', 'net-topologies', 'net-lan-man-wan', 'net-packet-headers-mtu', 'net-error-routing-protocols',
    ]);
    const netSecurity = new Set([
      'net-http-https', 'net-tls-security', 'net-vpn-tunneling', 'net-rest-cookies-cors',
    ]);

    if (dbmsServer.has(id)) return '/images/cs/dbms-server-room.jpg';
    if (dbmsSchema.has(id)) return '/images/cs/dbms-schema-monitor.jpg';
    if (dbmsIndex.has(id)) return '/images/cs/dbms-index-analytics.jpg';
    if (netRack.has(id)) return '/images/cs/net-switch-rack.jpg';
    if (netSecurity.has(id)) return '/images/cs/net-security-padlock.jpg';
    return '/images/cs/net-global-fiber.jpg';
  });

  protected readonly activeNodeLabel = computed(() => {
    const s = this.currentStep();
    return s.pillLabel || this.subjectNodes()[this.activeNodeIndex()]?.title || s.badge;
  });

  protected readonly windowBadge = computed(() => {
    const s = this.concept().subject;
    if (s === 'os') return 'OS';
    if (s === 'dbms') return 'DB';
    if (s === 'networks') return 'NET';
    return 'OOP';
  });

  protected readonly activePreset = computed<CsVisualPreset | null>(
    () => CS_VISUAL_PRESETS[this.concept().id] ?? null,
  );

  protected readonly windowTitle = computed(() => {
    if (this.isRoundRobin()) return 'Round Robin CPU Scheduling (q = 2ms)';
    const preset = this.activePreset();
    if (preset) return preset.heading;
    return this.concept().title;
  });

  protected readonly stageHint = computed(() => {
    if (this.isRoundRobin()) return 'Watch 3D process blocks move between RAM, CPU Core, and Gantt chart.';
    if (this.isPhotoMode()) return 'Real-world environment view — step through each stage with voice narration.';
    return 'Step through it or tap any stage card to jump straight there with voice.';
  });

  protected readonly wrapHeading = computed(() => {
    const preset = this.activePreset();
    if (preset) return preset.wrapHeading;
    const s = this.concept().subject;
    if (s === 'networks') return 'What the message looks like now';
    if (s === 'dbms') return 'What happens to your transaction now';
    if (s === 'oop') return 'What memory looks like now';
    return 'What happens inside the OS now';
  });

  protected readonly basicsText = computed(() => {
    const c = this.concept();
    if (this.isRoundRobin()) {
      return 'Before watching the scheduler: Round Robin gives every waiting process a fixed time slice called a quantum (q = 2ms). When time runs out, the CPU saves that process and moves it to the back of the Ready Queue so no process starves!';
    }
    return `Before stepping through: ${c.summary} ${c.keyPoints[0] ?? ''}`;
  });

  protected readonly subjectNodes = computed<CsNodeSpec[]>(() => {
    const preset = this.activePreset();
    if (preset) return preset.nodes;
    const s = this.concept().subject;
    if (s === 'networks') {
      return [
        { art: 'laptop', title: 'Laptop (client)', sub: 'Browser · App' },
        { art: 'switch', title: 'Switch', sub: 'Layer 2 · MAC' },
        { art: 'router', title: 'Router', sub: 'Layer 3 · IP' },
        { art: 'server', title: 'Server', sub: 'Port 443 · API' },
      ];
    }
    if (s === 'dbms') {
      return [
        { art: 'terminal', title: 'SQL Client', sub: 'BEGIN TX' },
        { art: 'lock', title: 'Lock Mgr', sub: 'Isolation' },
        { art: 'ram', title: 'Buffer Pool', sub: 'Dirty Page' },
        { art: 'wal', title: 'WAL Log', sub: 'Durability' },
        { art: 'disk', title: 'Database Disk', sub: 'Committed' },
      ];
    }
    if (s === 'oop') {
      return [
        { art: 'blueprint', title: 'Class Blueprint', sub: 'Compile time' },
        { art: 'heap', title: 'Heap Object', sub: 'new Instance()' },
        { art: 'vtable', title: 'vtable Lookup', sub: 'Dynamic bind' },
        { art: 'cpu', title: 'Method Exec', sub: 'CPU Stack' },
      ];
    }
    return [
      { art: 'program', title: 'Process (PCB)', sub: 'Created' },
      { art: 'ram', title: 'Ready Queue', sub: 'RAM Memory' },
      { art: 'cpu', title: 'CPU Core', sub: 'Executing' },
      { art: 'disk', title: 'Storage / Exit', sub: 'Saved clean' },
    ];
  });

  protected readonly steps = computed<CsSimStep[]>(() => {
    const c = this.concept();

    // Rich authentic Round Robin CPU Scheduling 3D simulation + live Gantt Chart!
    if (c.id === 'os-cpu-scheduling') {
      const C = { P1: '#6c7ff2', P2: '#f59e0b', P3: '#06b6d4', P4: '#a855f7' };
      return [
        {
          badge: 't=0',
          title: 'Initial Ready Queue (q = 2ms)',
          desc: 'Four processes arrive at t = 0: P1 (5ms), P2 (3ms), P3 (2ms), and P4 (4ms). Round Robin pulls P1 first from the front.',
          narration: 'Four processes sit in the Ready Queue: P1 needs 5 milliseconds, P2 needs 3, P3 needs 2, and P4 needs 4. The CPU quantum is 2 milliseconds.',
          time: 0,
          procs: [
            { id: 'P1', rem: 5, zone: 'queue', color: C.P1 },
            { id: 'P2', rem: 3, zone: 'queue', color: C.P2 },
            { id: 'P3', rem: 2, zone: 'queue', color: C.P3 },
            { id: 'P4', rem: 4, zone: 'queue', color: C.P4 },
          ],
          gantt: [],
        },
        {
          badge: 'P1 (0–2)',
          title: 'Dispatch P1 to CPU (0–2ms)',
          desc: 'P1 runs for one full quantum (2ms). Remaining burst drops from 5ms → 3ms, so it will return to the back of the queue.',
          narration: 'P1 moves into the CPU and runs from 0 to 2 milliseconds. It still has 3 milliseconds left, so it gets preempted back to the queue.',
          time: 2,
          procs: [
            { id: 'P1', rem: 3, zone: 'cpu', color: C.P1 },
            { id: 'P2', rem: 3, zone: 'queue', color: C.P2 },
            { id: 'P3', rem: 2, zone: 'queue', color: C.P3 },
            { id: 'P4', rem: 4, zone: 'queue', color: C.P4 },
          ],
          gantt: [{ pid: 'P1', start: 0, end: 2, color: C.P1 }],
        },
        {
          badge: 'P2 (2–4)',
          title: 'Context Switch → P2 runs (2–4ms)',
          desc: 'P1 goes to the back of the Ready Queue. P2 runs 2ms (3ms → 1ms remaining).',
          narration: 'Context switch! P2 takes the CPU from 2 to 4 milliseconds, leaving just 1 millisecond remaining.',
          time: 4,
          procs: [
            { id: 'P2', rem: 1, zone: 'cpu', color: C.P2 },
            { id: 'P3', rem: 2, zone: 'queue', color: C.P3 },
            { id: 'P4', rem: 4, zone: 'queue', color: C.P4 },
            { id: 'P1', rem: 3, zone: 'queue', color: C.P1 },
          ],
          gantt: [
            { pid: 'P1', start: 0, end: 2, color: C.P1 },
            { pid: 'P2', start: 2, end: 4, color: C.P2 },
          ],
        },
        {
          badge: 'P3 (4–6)',
          title: 'P3 finishes completely! (4–6ms)',
          desc: 'P3 needed exactly 2ms, so it completes within this single quantum and exits to the Completed tray.',
          narration: 'P3 needs only 2 milliseconds, so it finishes right on time at 6 milliseconds and moves to Completed!',
          time: 6,
          procs: [
            { id: 'P3', rem: 0, zone: 'done', color: '#10b981' },
            { id: 'P4', rem: 4, zone: 'queue', color: C.P4 },
            { id: 'P1', rem: 3, zone: 'queue', color: C.P1 },
            { id: 'P2', rem: 1, zone: 'queue', color: C.P2 },
          ],
          gantt: [
            { pid: 'P1', start: 0, end: 2, color: C.P1 },
            { pid: 'P2', start: 2, end: 4, color: C.P2 },
            { pid: 'P3', start: 4, end: 6, color: C.P3 },
          ],
        },
        {
          badge: 'P4 (6–8)',
          title: 'P4 runs first quantum (6–8ms)',
          desc: 'P4 runs from 6ms → 8ms (4ms → 2ms remaining) and cycles behind P1 and P2.',
          narration: 'P4 runs from 6 to 8 milliseconds and cycles back with 2 milliseconds remaining.',
          time: 8,
          procs: [
            { id: 'P4', rem: 2, zone: 'cpu', color: C.P4 },
            { id: 'P1', rem: 3, zone: 'queue', color: C.P1 },
            { id: 'P2', rem: 1, zone: 'queue', color: C.P2 },
            { id: 'P3', rem: 0, zone: 'done', color: '#10b981' },
          ],
          gantt: [
            { pid: 'P1', start: 0, end: 2, color: C.P1 },
            { pid: 'P2', start: 2, end: 4, color: C.P2 },
            { pid: 'P3', start: 4, end: 6, color: C.P3 },
            { pid: 'P4', start: 6, end: 8, color: C.P4 },
          ],
        },
        {
          badge: 'P1·P2 (8–11)',
          title: 'P1 runs (8–10ms), P2 finishes early (10–11ms)',
          desc: 'P1 drops 3ms → 1ms. Next, P2 only needs 1ms, so it releases the CPU early at 11ms and moves to Completed!',
          narration: 'In round two, P1 runs 8 to 10 leaving 1 millisecond. Then P2 finishes its last millisecond early at 11.',
          time: 11,
          procs: [
            { id: 'P2', rem: 0, zone: 'done', color: '#10b981' },
            { id: 'P3', rem: 0, zone: 'done', color: '#10b981' },
            { id: 'P4', rem: 2, zone: 'queue', color: C.P4 },
            { id: 'P1', rem: 1, zone: 'queue', color: C.P1 },
          ],
          gantt: [
            { pid: 'P1', start: 0, end: 2, color: C.P1 },
            { pid: 'P2', start: 2, end: 4, color: C.P2 },
            { pid: 'P3', start: 4, end: 6, color: C.P3 },
            { pid: 'P4', start: 6, end: 8, color: C.P4 },
            { pid: 'P1', start: 8, end: 10, color: C.P1 },
            { pid: 'P2', start: 10, end: 11, color: C.P2 },
          ],
        },
        {
          badge: 'Done (14ms)',
          title: 'P4 finishes (11–13ms) & P1 finishes (13–14ms)',
          desc: 'All 4 processes complete fairly at t = 14ms with zero starvation! A tiny quantum increases context-switch overhead, while a huge quantum behaves like FCFS.',
          narration: 'Finally P4 finishes at 13 and P1 finishes at 14 milliseconds. Every process got fair CPU time with zero starvation!',
          time: 14,
          procs: [
            { id: 'P1', rem: 0, zone: 'done', color: '#10b981' },
            { id: 'P2', rem: 0, zone: 'done', color: '#10b981' },
            { id: 'P3', rem: 0, zone: 'done', color: '#10b981' },
            { id: 'P4', rem: 0, zone: 'done', color: '#10b981' },
          ],
          gantt: [
            { pid: 'P1', start: 0, end: 2, color: C.P1 },
            { pid: 'P2', start: 2, end: 4, color: C.P2 },
            { pid: 'P3', start: 4, end: 6, color: C.P3 },
            { pid: 'P4', start: 6, end: 8, color: C.P4 },
            { pid: 'P1', start: 8, end: 10, color: C.P1 },
            { pid: 'P2', start: 10, end: 11, color: C.P2 },
            { pid: 'P4', start: 11, end: 13, color: C.P4 },
            { pid: 'P1', start: 13, end: 14, color: C.P1 },
          ],
        },
      ];
    }

    // Concept-specific real-hardware stages, traveling pills & encapsulation chips!
    const preset = this.activePreset();
    const nodes = this.subjectNodes();
    const pts = c.keyPoints.slice(0, Math.min(nodes.length, 5));

    const pillBySubject = (idx: number): string => {
      if (preset?.pills[idx]) return preset.pills[idx];
      if (c.subject === 'networks') return ['Data', 'Frame (MAC)', 'Packet (IP)', '200 OK'][idx] ?? 'Data';
      if (c.subject === 'dbms') return ['BEGIN TX', 'Row Lock', 'Dirty Page', 'WAL Sync', 'COMMIT'][idx] ?? 'TX';
      if (c.subject === 'oop') return ['Class', 'new Obj()', 'vtable →', 'Return'][idx] ?? 'Ref';
      return ['Step 1', 'Step 2', 'Step 3', 'Done'][idx] ?? 'Task';
    };

    const wrapBySubject = (idx: number): WrapChip[] => {
      if (preset?.chips.length) {
        return preset.chips.slice(0, Math.min(preset.chips.length, idx + 1));
      }
      if (c.subject === 'networks') {
        if (idx === 0) return [{ label: 'Data', tone: 'green' }];
        if (idx === 1) return [{ label: 'ETH Header', tone: 'amber' }, { label: 'TCP', tone: 'blue' }, { label: 'Data', tone: 'green' }];
        if (idx === 2) return [{ label: 'IP Header', tone: 'purple' }, { label: 'TCP', tone: 'blue' }, { label: 'Data', tone: 'green' }];
        return [{ label: 'HTTP 200 OK', tone: 'green' }, { label: 'TLS Encrypted', tone: 'cyan' }];
      }
      return [{ label: `Stage ${idx + 1}`, tone: 'blue' }];
    };

    const list: CsSimStep[] = pts.map((pt, i) => {
      const nodeIdx = Math.min(i, nodes.length - 1);
      return {
        badge: `Step ${i + 1}`,
        title: `${nodes[nodeIdx]?.title ?? 'Stage'} — Step ${i + 1}`,
        desc: pt,
        narration: pt,
        activeNode: nodeIdx,
        pillLabel: pillBySubject(nodeIdx),
        wrapChips: wrapBySubject(nodeIdx),
      };
    });

    if (c.interviewQA[0]) {
      const last = nodes.length - 1;
      list.push({
        badge: 'Interview Q',
        title: `Interview Check: ${c.interviewQA[0].q}`,
        desc: c.interviewQA[0].a,
        narration: `Quick interview check: ${c.interviewQA[0].q}. Answer: ${c.interviewQA[0].a}`,
        activeNode: last,
        pillLabel: 'Done ✓',
        wrapChips: wrapBySubject(last),
      });
    }

    return list.length > 0
      ? list
      : [
          {
            badge: 'Overview',
            title: c.title,
            desc: c.summary,
            narration: c.summary,
            activeNode: 0,
            pillLabel: pillBySubject(0),
            wrapChips: wrapBySubject(0),
          },
        ];
  });

  protected readonly currentStep = computed(
    () => this.steps()[this.stepIndex()] ?? this.steps()[0],
  );

  protected readonly activeNodeIndex = computed(() => this.currentStep().activeNode ?? 0);

  protected readonly pillPercent = computed(() => {
    const count = Math.max(1, this.subjectNodes().length);
    const idx = Math.max(0, Math.min(count - 1, this.activeNodeIndex()));
    return ((idx + 0.5) / count) * 100;
  });

  protected readonly queueProcs = computed(() =>
    (this.currentStep().procs ?? []).filter((p) => p.zone === 'queue'),
  );
  protected readonly cpuProcs = computed(() =>
    (this.currentStep().procs ?? []).filter((p) => p.zone === 'cpu'),
  );
  protected readonly doneProcs = computed(() =>
    (this.currentStep().procs ?? []).filter((p) => p.zone === 'done'),
  );

  constructor() {
    effect(() => {
      this.concept();
      untracked(() => {
        this.stopAll();
        this.stepIndex.set(0);
      });
    });
  }

  ngOnDestroy(): void {
    this.stopAll();
  }

  protected setSpeed(rate: number): void {
    this.narrator.setSpeed(rate);
    if (this.isSpeakingHere()) {
      if (this.isPlaying()) {
        this.runStep(this.runToken, this.stepIndex());
      } else {
        this.speakCurrentStep(this.runToken);
      }
    }
  }

  protected toggleVoice(): void {
    this.narrator.toggleVoice();
    if (!this.narrator.voiceOn()) {
      this.isSpeakingHere.set(false);
    }
  }

  protected togglePlay(): void {
    if (this.isPlaying()) {
      this.stopAll();
      return;
    }
    if (!this.narrator.voiceOn()) {
      this.narrator.toggleVoice();
    }
    if (this.stepIndex() >= this.steps().length - 1) {
      this.stepIndex.set(0);
    }
    const token = ++this.runToken;
    this.isPlaying.set(true);
    this.runStep(token, this.stepIndex());
  }

  protected reset(): void {
    this.stopAll();
    this.stepIndex.set(0);
  }

  protected prev(): void {
    this.stopAll();
    this.stepIndex.update((i) => Math.max(0, i - 1));
    this.speakCurrentStep(this.runToken);
  }

  protected next(): void {
    this.stopAll();
    this.stepIndex.update((i) => Math.min(this.steps().length - 1, i + 1));
    this.speakCurrentStep(this.runToken);
  }

  protected jumpToNode(nodeIdx: number): void {
    const match = this.steps().findIndex((s) => s.activeNode === nodeIdx);
    const target = match >= 0 ? match : Math.min(nodeIdx, this.steps().length - 1);
    this.stopAll();
    this.stepIndex.set(target);
    this.speakCurrentStep(this.runToken);
  }

  protected jumpToStep(idx: number): void {
    this.stopAll();
    this.stepIndex.set(Math.max(0, Math.min(this.steps().length - 1, idx)));
    this.speakCurrentStep(this.runToken);
  }

  private runStep(token: number, idx: number): void {
    if (token !== this.runToken || !this.isPlaying()) return;
    const all = this.steps();
    if (idx >= all.length) {
      this.isSpeakingHere.set(false);
      this.isPlaying.set(false);
      return;
    }
    this.stepIndex.set(idx);
    const step = all[idx];

    if (this.narrator.voiceOn()) {
      this.isSpeakingHere.set(true);
      this.narrator.speak(step.narration, () => {
        if (token !== this.runToken || !this.isPlaying()) return;
        this.isSpeakingHere.set(false);
        this.timer = setTimeout(() => {
          if (token !== this.runToken || !this.isPlaying()) return;
          this.runStep(token, idx + 1);
        }, 420);
      });
    } else {
      this.isSpeakingHere.set(false);
      this.timer = setTimeout(() => {
        if (token !== this.runToken || !this.isPlaying()) return;
        this.runStep(token, idx + 1);
      }, 2500);
    }
  }

  private speakCurrentStep(token: number): void {
    if (!this.narrator.voiceOn()) {
      this.isSpeakingHere.set(false);
      return;
    }
    this.isSpeakingHere.set(true);
    this.narrator.speak(this.currentStep().narration, () => {
      if (token !== this.runToken) return;
      this.isSpeakingHere.set(false);
    });
  }

  private stopAll(): void {
    this.runToken++;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.narrator.stop();
    this.isSpeakingHere.set(false);
    this.isPlaying.set(false);
  }
}
