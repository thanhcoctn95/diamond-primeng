import { AfterViewChecked, Component, ElementRef, computed, effect, inject, signal, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConfirmationService, MenuItem } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DialogModule } from 'primeng/dialog';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { Menu, MenuModule } from 'primeng/menu';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { TagModule } from 'primeng/tag';
import {
  CHAT_CURRENT_USER,
  CHAT_ONLINE_USERS,
  CHAT_ROOMS,
  CHAT_USERS,
  ChatMessage,
  ChatParticipant,
  ChatRoom,
  ChatUser,
} from '../../../mock/apps-comm/chat.mock';

/** Apps / Chat – 1:1 với Diamond (/apps/chat). Dữ liệu trong bộ nhớ (signal). */
@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-chat',
  standalone: true,
  imports: [
    NgTemplateOutlet,
    FormsModule,
    AvatarModule,
    ButtonModule,
    ConfirmDialogModule,
    DialogModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    MenuModule,
    OverlayBadgeModule,
    TagModule,
  ],
  providers: [ConfirmationService],
  template: `
    <div class="flex card overflow-hidden" style="height: 70vh; min-height: 500px; max-height: 800px">
      <!-- ===== Danh sách cuộc trò chuyện ===== -->
      <div class="md:block h-full overflow-hidden" [class]="showChatView ? 'hidden md:block' : 'block w-full md:w-auto'">
        <div class="w-full md:w-[320px] h-full bg-surface-0 dark:bg-surface-900 md:border-r border-surface-200 dark:border-surface-700 flex flex-col overflow-hidden">
          <div class="flex-1 flex flex-col min-h-0">
            <div class="border-b border-surface-200 dark:border-surface-700">
              <div class="px-4 pt-4 pb-2 flex flex-col gap-4">
                <div class="flex justify-between items-center">
                  <h3 class="text-base font-medium text-surface-900 dark:text-surface-0">Online</h3>
                  <button class="text-base font-medium text-primary-600 dark:text-primary-400 cursor-pointer">See All</button>
                </div>
                <div tabindex="0" class="flex gap-3 overflow-x-auto scrollbar-none p-1">
                  @for (u of onlineUsers; track u.id) {
                    <div
                      class="shrink-0 p-0.5 rounded-full outline-2 -outline-offset-1 cursor-pointer"
                      [class]="u.isViewed ? 'outline-surface-300 dark:outline-surface-600' : 'outline-primary-600 dark:outline-primary-400'"
                    >
                      <img class="w-10 h-10 rounded-full" [src]="u.avatar" [alt]="u.name" />
                    </div>
                  }
                </div>
              </div>
              <div class="p-4 flex gap-2">
                <p-iconfield class="flex-1">
                  <p-inputicon class="pi pi-search" />
                  <input pInputText placeholder="Search" class="w-full" [(ngModel)]="searchQuery" />
                </p-iconfield>
                <button pButton severity="secondary" [outlined]="true" aria-label="New Message" class="shrink-0" (click)="showNewChatDialog = true">
                  <i class="pi pi-plus" pButtonIcon></i>
                </button>
              </div>
            </div>

            <!-- Tabs -->
            <div class="border-b border-surface-200 dark:border-surface-700">
              <div class="flex">
                @for (tab of tabs(); track tab; let i = $index) {
                  <div class="flex-1 px-4 py-2 cursor-pointer transition-colors" [class.border-b-2]="activeTab() === i" [class.border-primary-500]="activeTab() === i" (click)="activeTab.set(i)">
                    <div class="text-center">
                      <span class="text-base font-medium" [class]="activeTab() === i ? 'text-primary-500' : 'text-surface-500 dark:text-surface-400'">{{ tab }}</span>
                    </div>
                  </div>
                }
              </div>
            </div>

            <div tabindex="0" class="flex-1 overflow-y-auto min-h-0 overscroll-contain">
              @switch (activeTab()) {
                @case (0) {
                  <div class="p-4 space-y-6">
                    @if (pinnedChats().length > 0) {
                      <div>
                        <h3 class="text-base font-medium text-surface-900 dark:text-surface-0 mb-3!">Pinned</h3>
                        <div class="space-y-2">
                          @for (c of pinnedChats(); track c.id) {
                            <ng-container *ngTemplateOutlet="chatItem; context: { $implicit: c, archived: false }" />
                          }
                        </div>
                      </div>
                    }
                    <div>
                      <h3 class="text-base font-medium text-surface-900 dark:text-surface-0 mb-3!">All Messages</h3>
                      @if (allChats().length > 0) {
                        <div class="space-y-2">
                          @for (c of allChats(); track c.id) {
                            <ng-container *ngTemplateOutlet="chatItem; context: { $implicit: c, archived: false }" />
                          }
                        </div>
                      } @else if (searchQuery().trim()) {
                        <ng-container *ngTemplateOutlet="empty; context: { $implicit: 'No chats found for' }" />
                      }
                    </div>
                  </div>
                }
                @case (1) {
                  <ng-container *ngTemplateOutlet="tabList; context: { $implicit: groupChats(), label: 'No group chats found for', archived: false }" />
                }
                @case (2) {
                  <ng-container *ngTemplateOutlet="tabList; context: { $implicit: unreadChats(), label: 'No unread chats found for', archived: false }" />
                }
                @case (3) {
                  <ng-container *ngTemplateOutlet="tabList; context: { $implicit: archivedChats(), label: 'No archived chats found for', archived: true }" />
                }
              }
            </div>
          </div>

          <p-dialog header="New Message" [(visible)]="showNewChatDialog" [modal]="true" [style]="{ width: '25rem' }" closeAriaLabel="Close">
            <div class="space-y-4">
              <div class="text-sm text-surface-500 dark:text-surface-400 mb-4">Select a contact to start a conversation</div>
              <div class="space-y-2 max-h-96 overflow-y-auto">
                @for (u of contacts; track u.id) {
                  <div class="p-3 rounded-xl flex items-center gap-3 cursor-pointer hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors" (click)="selectContact(u)">
                    @if (u.avatar) {
                      <p-avatar [image]="u.avatar" size="normal" shape="circle" class="w-10 h-10" />
                    } @else {
                      <p-avatar [label]="initials(u.name)" size="normal" shape="circle" class="w-10 h-10 bg-primary-100 text-primary-600" />
                    }
                    <div class="flex-1">
                      <div class="text-base font-medium text-surface-900 dark:text-surface-0">{{ u.name }}</div>
                      <div class="text-sm text-surface-500 dark:text-surface-400">{{ u.role }} at {{ u.company }}</div>
                    </div>
                    <div class="text-xs text-surface-500 dark:text-surface-400 capitalize">{{ u.status }}</div>
                  </div>
                }
              </div>
            </div>
          </p-dialog>
        </div>
      </div>

      <!-- ===== Khung chat ===== -->
      <div class="flex-1 flex-col h-full min-h-0 min-w-0" [class]="showChatView ? 'flex' : 'hidden md:flex'">
        <div class="px-4 xl:px-6 py-3 xl:py-4 border-b border-surface-200 dark:border-surface-700 flex justify-between items-center shrink-0">
          <div class="flex items-center gap-2 xl:gap-3 min-w-0">
            <button pButton severity="secondary" size="small" [text]="true" aria-label="Back to chats" class="md:hidden!" (click)="showChatView = false">
              <i class="pi pi-arrow-left" pButtonIcon></i>
            </button>
            @if (activeChat(); as chat) {
              @if (chat.avatar) {
                <div class="w-8 h-8 xl:w-10 xl:h-10 cursor-pointer overflow-hidden" (click)="toggleContactInfo()">
                  <img class="w-full h-full rounded-full" [class]="chat.type === 'group' ? 'object-contain' : 'object-cover'" [src]="chat.avatar" [alt]="chat.name" />
                </div>
              } @else {
                <div class="w-8 h-8 xl:w-10 xl:h-10 bg-surface-900 dark:bg-surface-100 rounded-full flex items-center justify-center cursor-pointer" (click)="toggleContactInfo()">
                  <ng-container *ngTemplateOutlet="squares; context: { $implicit: 'w-1.5 h-1.5 xl:w-2 xl:h-2' }" />
                </div>
              }
              <div class="flex flex-1 flex-col min-w-0 cursor-pointer" (click)="toggleContactInfo()">
                <h3 class="text-sm xl:text-base font-medium text-surface-900 dark:text-surface-0 hover:text-primary-600 dark:hover:text-primary-400 transition-colors truncate">
                  {{ chat.name }}
                </h3>
                @if (chat.type === 'group') {
                  <p class="text-xs xl:text-sm text-surface-500 dark:text-surface-400 truncate">{{ formatParticipants(chat.participants || []) }}</p>
                }
              </div>
            }
          </div>
          <div class="flex items-center gap-2 xl:gap-3 shrink-0">
            <button pButton severity="secondary" size="small" [outlined]="true" aria-label="Video call"><i class="pi pi-video" pButtonIcon></i></button>
            <div>
              <p-menu #menu [model]="menuItems()" [popup]="true" appendTo="body" />
              <button pButton severity="secondary" size="small" [outlined]="true" aria-label="More options" (click)="menu.toggle($event)">
                <i class="pi pi-ellipsis-v" pButtonIcon></i>
              </button>
            </div>
          </div>
        </div>

        <div class="flex-1 flex relative overflow-hidden min-h-0">
          <!-- Tin nhắn -->
          <div class="flex flex-1 min-w-0">
            <div class="flex-1 flex flex-col h-full min-h-0 min-w-0">
              <div #messages tabindex="0" class="flex-1 overflow-y-auto p-4 xl:p-6 space-y-4 xl:space-y-6 min-h-0 overscroll-contain">
                @for (m of activeChat()?.messages || []; track m.id) {
                  @if (m.isNewDay) {
                    <div class="flex items-center gap-4 xl:gap-6 mb-4 xl:mb-6">
                      <div class="flex-1 h-px bg-surface-200 dark:bg-surface-700"></div>
                      <span class="text-xs xl:text-sm text-surface-500 dark:text-surface-400">{{ m.dateLabel }}</span>
                      <div class="flex-1 h-px bg-surface-200 dark:bg-surface-700"></div>
                    </div>
                  }
                  @if (m.senderId === 'me') {
                    <div class="flex justify-end items-start gap-2 xl:gap-4 pl-8 xl:pl-16">
                      <span class="text-xs text-surface-500 dark:text-surface-400 mt-2">{{ m.time }}</span>
                      <div class="px-3 py-2 bg-primary-100 dark:bg-primary-900 rounded-xl max-w-xs xl:max-w-sm">
                        <p class="text-sm text-surface-900 dark:text-surface-0 wrap-break-word">{{ m.content }}</p>
                      </div>
                    </div>
                  } @else {
                    <div class="flex justify-start items-start gap-2 xl:gap-4 pr-8 xl:pr-16">
                      @if (m.senderAvatar) {
                        <p-avatar [image]="m.senderAvatar" size="normal" shape="circle" class="w-6 h-6 xl:w-8 xl:h-8 cursor-pointer shrink-0!" (click)="openUserProfile(m.senderId)" />
                      } @else {
                        <p-avatar
                          [label]="initials(m.senderName)"
                          size="normal"
                          shape="circle"
                          class="w-6 h-6 xl:w-8 xl:h-8 cursor-pointer shrink-0! bg-primary-100 text-primary-600"
                          (click)="openUserProfile(m.senderId)"
                        />
                      }
                      <div class="px-3 py-2 bg-surface-100 dark:bg-surface-700 rounded-xl max-w-xs xl:max-w-sm">
                        <p class="text-sm text-surface-900 dark:text-surface-0 wrap-break-word">{{ m.content }}</p>
                      </div>
                      <span class="text-xs text-surface-500 dark:text-surface-400 mt-2">{{ m.time }}</span>
                    </div>
                  }
                }
              </div>
              <div class="px-4 xl:px-6 py-3 xl:py-5 border-t border-surface-200 dark:border-surface-700 flex items-center gap-2 xl:gap-4 shrink-0">
                <input pInputText placeholder="Write a message" class="flex-1 min-w-0" [(ngModel)]="newMessage" (keyup.enter)="sendMessage()" />
                <div class="flex items-center gap-2 xl:gap-3">
                  <button pButton severity="secondary" size="small" [outlined]="true" aria-label="Attach" class="xl:hidden!"><i class="pi pi-paperclip" pButtonIcon></i></button>
                  <div class="hidden! xl:flex! items-center gap-2">
                    <button pButton severity="secondary" [outlined]="true" aria-label="Attach"><i class="pi pi-paperclip" pButtonIcon></i></button>
                    <button pButton severity="secondary" [outlined]="true" aria-label="Image"><i class="pi pi-image" pButtonIcon></i></button>
                  </div>
                  <div class="w-px h-4 bg-surface-200 dark:bg-surface-700 hidden! xl:block!"></div>
                  <button pButton size="small" aria-label="Send" class="xl:hidden!" (click)="sendMessage()"><i class="pi pi-send" pButtonIcon></i></button>
                  <button pButton class="hidden! xl:flex!" (click)="sendMessage()"><i class="pi pi-send" pButtonIcon></i><span pButtonLabel>Send</span></button>
                </div>
              </div>
            </div>
          </div>

          <!-- Thông tin nhóm / hồ sơ -->
          <div class="h-full">
            @if (showContactInfo || (showUserProfile && selectedUser())) {
              <div class="h-full">
                <div class="xl:hidden! absolute inset-0 bg-black/50 z-40" (click)="toggleContactInfo()"></div>
                <div
                  class="h-full bg-surface-0 dark:bg-surface-900 flex flex-col overflow-hidden w-full xl:w-80 fixed xl:relative inset-y-0 right-0 xl:inset-auto z-50 xl:z-auto border-l-0 xl:border-l border-surface-200 dark:border-surface-700 shadow-none"
                >
                  @if (showContactInfo) {
                    <div class="p-6 border-b border-surface-200 dark:border-surface-700 shrink-0">
                      <button pButton severity="secondary" size="small" [text]="true" [rounded]="true" aria-label="Close" class="absolute! top-4 right-4 z-10" (click)="toggleContactInfo()">
                        <i class="pi pi-times" pButtonIcon></i>
                      </button>
                      <h3 class="text-lg font-medium text-surface-900 dark:text-surface-0">Group Info</h3>
                    </div>
                    <div class="flex-1 overflow-y-auto p-6">
                      <div class="space-y-4">
                        @for (p of activeChat()?.participants || []; track p.id) {
                          <div class="flex items-center gap-3">
                            @if (p.avatar) {
                              <p-avatar [image]="p.avatar" size="normal" shape="circle" class="w-10 h-10 cursor-pointer" (click)="openUserProfile(p.id)" />
                            } @else {
                              <p-avatar [label]="initials(p.name)" size="normal" shape="circle" class="w-10 h-10 bg-primary-100 text-primary-600 cursor-pointer" (click)="openUserProfile(p.id)" />
                            }
                            <div class="flex-1">
                              <p class="text-base font-medium text-surface-900 dark:text-surface-0">{{ p.name }}</p>
                              <p class="text-sm text-surface-500 dark:text-surface-400 capitalize">{{ p.status }}</p>
                            </div>
                          </div>
                        }
                      </div>
                    </div>
                  } @else if (selectedUser(); as u) {
                    <div class="p-6 border-b border-surface-200 dark:border-surface-700 flex flex-col items-center gap-6">
                      <button pButton severity="secondary" size="small" [text]="true" [rounded]="true" aria-label="Close" class="absolute! top-4 right-4 z-10" (click)="closeUserProfile()">
                        <i class="pi pi-times" pButtonIcon></i>
                      </button>
                      <div class="flex flex-col items-center gap-4">
                        @if (u.avatar) {
                          <p-avatar [image]="u.avatar" size="large" shape="circle" class="w-16 h-16" />
                        } @else {
                          <p-avatar [label]="initials(u.name)" size="large" shape="circle" class="w-16 h-16 bg-primary-100 text-primary-600" />
                        }
                        <h3 class="text-xl font-medium text-surface-900 dark:text-surface-0">{{ u.name }}</h3>
                      </div>
                      <div class="flex items-center justify-center gap-2 w-full">
                        <button pButton severity="secondary" [rounded]="true" aria-label="Call"><i class="pi pi-phone" pButtonIcon></i></button>
                        <button pButton severity="secondary" [rounded]="true" aria-label="Video"><i class="pi pi-video" pButtonIcon></i></button>
                        <button pButton severity="secondary" [rounded]="true" aria-label="More"><i class="pi pi-ellipsis-h" pButtonIcon></i></button>
                      </div>
                    </div>
                    <div class="px-4 pt-4">
                      <h4 class="text-base font-medium text-surface-900 dark:text-surface-0">Main info</h4>
                    </div>
                    <div class="flex-1 overflow-y-auto">
                      @for (row of profileRows(u); track row.label; let last = $last) {
                        <div class="px-4 py-4 flex items-center gap-2">
                          <i class="pi text-surface-500 dark:text-surface-400 text-xs" [class]="row.icon"></i>
                          <span class="flex-1 text-sm text-surface-500 dark:text-surface-400">{{ row.label }}</span>
                          @if (row.tag) {
                            <p-tag [value]="row.value" [severity]="row.severity" />
                          } @else {
                            <span class="text-sm font-medium text-surface-900 dark:text-surface-0">{{ row.value }}</span>
                          }
                        </div>
                        @if (!last) {
                          <div class="mx-4 h-px bg-surface-200 dark:bg-surface-700"></div>
                        }
                      }
                      <div class="px-4 pt-4 pb-2">
                        <h4 class="text-base font-medium text-surface-900 dark:text-surface-0">Linked threads</h4>
                      </div>
                      @for (t of u.linkedThreads; track t) {
                        <div class="px-4 py-2 flex items-center gap-2">
                          <i class="pi pi-link text-surface-500 dark:text-surface-400 text-xs"></i>
                          <span class="text-sm text-surface-500 dark:text-surface-400">{{ t }}</span>
                        </div>
                      }
                    </div>
                  }
                </div>
              </div>
            }
          </div>
        </div>
      </div>
      <p-confirmdialog />
    </div>

    <!-- Một mục cuộc trò chuyện -->
    <ng-template #chatItem let-chat let-archived="archived">
      <div
        class="p-4 relative rounded-2xl flex gap-3 cursor-pointer transition-colors"
        [class]="activeChatId() === chat.id ? 'bg-surface-100 dark:bg-surface-700' : 'bg-surface-0 dark:bg-surface-900 hover:bg-surface-100 dark:hover:bg-surface-700'"
        (click)="selectChat(chat.id)"
      >
        <div class="relative">
          @if (chat.type === 'group' && chat.avatar) {
            <div class="w-10 h-10"><img class="w-full h-full rounded-full object-contain" [src]="chat.avatar" [alt]="chat.name" /></div>
          } @else if (chat.type === 'group') {
            <div class="w-10 h-10 bg-surface-900 dark:bg-surface-100 rounded-full flex items-center justify-center">
              <ng-container *ngTemplateOutlet="squares; context: { $implicit: 'w-2 h-2' }" />
            </div>
          } @else {
            <div class="w-10 h-10">
              <p-overlaybadge class="inline-flex">
                @if (chat.avatar) {
                  <p-avatar [image]="chat.avatar" size="normal" shape="circle" class="p-overlay-badge w-10 h-10" />
                } @else {
                  <p-avatar [label]="initials(chat.name)" size="normal" shape="circle" class="p-overlay-badge w-10 h-10 bg-primary-100 text-primary-600" />
                }
              </p-overlaybadge>
            </div>
          }
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-center justify-between mb-1">
            <span class="text-base font-medium text-surface-900 dark:text-surface-0 truncate">{{ chat.name }}</span>
            <span class="text-sm text-surface-500 dark:text-surface-400">{{ lastTime(chat) }}</span>
          </div>
          <div class="flex items-center gap-1">
            @if (archived) {
              <i class="pi pi-inbox text-surface-400 dark:text-surface-500 text-xs"></i>
            }
            <p class="text-sm text-surface-500 dark:text-surface-400 truncate flex-1">
              {{ chat.type === 'group' ? lastSender(chat) + ': ' + lastMessage(chat) : lastMessage(chat) }}
            </p>
            @if (!archived && chat.unreadCount > 0) {
              <div class="w-5 h-5 shrink-0 bg-primary-500 rounded-full flex items-center justify-center">
                <span class="text-xs font-bold text-white">{{ chat.unreadCount }}</span>
              </div>
            }
            @if (chat.pinned) {
              <i class="pi pi-thumbtack text-surface-400 dark:text-surface-500 text-xs shrink-0"></i>
            }
          </div>
        </div>
      </div>
    </ng-template>

    <ng-template #tabList let-list let-label="label" let-archived="archived">
      <div class="p-4">
        @if (list.length > 0) {
          <div class="space-y-2">
            @for (c of list; track c.id) {
              <ng-container *ngTemplateOutlet="chatItem; context: { $implicit: c, archived: archived }" />
            }
          </div>
        } @else if (searchQuery().trim()) {
          <ng-container *ngTemplateOutlet="empty; context: { $implicit: label }" />
        }
      </div>
    </ng-template>

    <ng-template #empty let-label>
      <div class="text-center py-8">
        <i class="pi pi-search text-surface-400 dark:text-surface-500 text-2xl mb-2"></i>
        <p class="text-surface-500 dark:text-surface-400 text-sm">{{ label }} "{{ searchQuery() }}"</p>
      </div>
    </ng-template>

    <ng-template #squares let-size>
      <div class="grid grid-cols-2 gap-px">
        <div class="bg-emerald-500 rounded-sm" [class]="size"></div>
        <div class="bg-red-400 rounded-sm" [class]="size"></div>
        <div class="bg-purple-500 rounded-sm" [class]="size"></div>
        <div class="bg-cyan-400 rounded-sm" [class]="size"></div>
      </div>
    </ng-template>
  `,
})
export class Chat implements AfterViewChecked {
  private readonly confirmation = inject(ConfirmationService);
  private readonly messagesEl = viewChild<ElementRef<HTMLElement>>('messages');
  readonly menu = viewChild<Menu>('menu');

  readonly onlineUsers = CHAT_ONLINE_USERS;
  readonly contacts: ChatUser[] = Object.values(CHAT_USERS);
  readonly currentUser = CHAT_CURRENT_USER;

  readonly chatRooms = signal<ChatRoom[]>(structuredClone(CHAT_ROOMS));
  readonly activeChatId = signal<number | null>(1);
  readonly selectedUserId = signal<number | null>(null);
  readonly searchQuery = signal('');
  readonly activeTab = signal(0);
  newMessage = '';
  showNewChatDialog = false;
  showContactInfo = false;
  showUserProfile = false;
  showChatView = false;
  private scrollPending = true;

  readonly activeChat = computed(() => this.chatRooms().find((c) => c.id === this.activeChatId()) ?? null);
  readonly selectedUser = computed(() => {
    const id = this.selectedUserId();
    return id ? (CHAT_USERS[id] ?? null) : null;
  });

  readonly pinnedChats = computed(() => this.filter(this.chatRooms().filter((c) => c.pinned && !c.archived)));
  readonly allChats = computed(() => this.filter(this.chatRooms().filter((c) => !c.archived)));
  readonly groupChats = computed(() => this.filter(this.chatRooms().filter((c) => c.type === 'group' && !c.archived)));
  readonly unreadChats = computed(() => this.filter(this.chatRooms().filter((c) => (c.unreadCount ?? 0) > 0 && !c.archived)));
  readonly archivedChats = computed(() => this.filter(this.chatRooms().filter((c) => c.archived)));
  readonly tabs = computed(() => {
    const base = ['All', 'Group', 'Unread'];
    return this.chatRooms().some((c) => c.archived) ? [...base, 'Archived'] : base;
  });

  readonly menuItems = computed<MenuItem[]>(() => {
    const chat = this.activeChat();
    return [
      { label: chat?.pinned ? 'Unpin Chat' : 'Pin Chat', icon: 'pi pi-thumbtack', command: () => this.togglePin() },
      { label: 'Delete Chat', icon: 'pi pi-trash', command: () => this.deleteChat() },
      {
        label: chat?.archived ? 'Restore Chat' : 'Archive Chat',
        icon: chat?.archived ? 'pi pi-replay' : 'pi pi-inbox',
        command: () => (chat?.archived ? this.restoreChat() : this.archiveChat()),
      },
    ];
  });

  constructor() {
    effect(() => {
      this.activeChat();
      this.scrollPending = true;
    });
    // Tab Archived biến mất khi hết chat lưu trữ → quay về tab All
    effect(() => {
      if (this.activeTab() >= this.tabs().length) this.activeTab.set(0);
    });
  }

  ngAfterViewChecked(): void {
    if (!this.scrollPending) return;
    const el = this.messagesEl()?.nativeElement;
    if (el) {
      el.scrollTop = el.scrollHeight;
      this.scrollPending = false;
    }
  }

  private filter(list: ChatRoom[]): ChatRoom[] {
    const q = this.searchQuery().toLowerCase().trim();
    return q ? list.filter((c) => c.name.toLowerCase().includes(q)) : list;
  }

  initials(name: string): string {
    return name
      .split(' ')
      .map((w) => w[0])
      .join('')
      .toUpperCase();
  }

  lastMessage(chat: ChatRoom): string {
    return chat.messages.length ? chat.messages[chat.messages.length - 1].content : 'Start conversation';
  }

  lastSender(chat: ChatRoom): string {
    if (!chat.messages.length) return '';
    const m = chat.messages[chat.messages.length - 1];
    return m.senderId === 'me' ? 'You' : m.senderName;
  }

  lastTime(chat: ChatRoom): string {
    return chat.messages.length ? chat.messages[chat.messages.length - 1].time : '';
  }

  formatParticipants(list: ChatParticipant[]): string {
    return list.length <= 3
      ? list.map((p) => p.name).join(', ')
      : `${list
          .slice(0, 3)
          .map((p) => p.name)
          .join(', ')} ...`;
  }

  profileRows(u: ChatUser) {
    return [
      { icon: 'pi-building', label: 'Company', value: u.company },
      { icon: 'pi-user', label: 'Role', value: u.role },
      { icon: 'pi-phone', label: 'Phone', value: u.phone },
      { icon: 'pi-envelope', label: 'Email', value: u.email },
      { icon: 'pi-calendar', label: 'First contact', value: u.firstContact },
      { icon: 'pi-user-plus', label: 'Created by', value: u.createdBy },
      { icon: 'pi-circle', label: 'Status', value: u.statusTag || '', tag: true, severity: u.statusTag === 'Active' ? ('success' as const) : ('secondary' as const) },
      { icon: 'pi-lock', label: 'Access', value: u.access || '', tag: true, severity: 'secondary' as const },
    ];
  }

  selectChat(id: number): void {
    this.activeChatId.set(id);
    this.showChatView = true;
  }

  selectContact(u: ChatUser): void {
    const existing = this.chatRooms().find((c) => c.type === 'individual' && c.name === u.name);
    if (existing) {
      this.selectChat(existing.id);
    } else {
      const rooms = this.chatRooms();
      const id = Math.max(...rooms.map((c) => c.id)) + 1;
      const room: ChatRoom = {
        id,
        name: u.name,
        type: 'individual',
        archived: false,
        avatar: u.avatar,
        participants: [{ id: u.id, name: u.name, avatar: u.avatar, status: u.status }],
        unreadCount: 0,
        messages: [],
      };
      this.chatRooms.set([room, ...rooms]);
      this.selectChat(id);
    }
    this.showNewChatDialog = false;
  }

  sendMessage(): void {
    const text = this.newMessage.trim();
    const id = this.activeChatId();
    if (!text || id == null) return;
    const msg: ChatMessage = {
      id: Date.now(),
      senderId: this.currentUser.id,
      senderName: this.currentUser.name,
      content: text,
      timestamp: new Date().toISOString(),
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      type: 'text',
    };
    this.chatRooms.update((rooms) => rooms.map((c) => (c.id === id ? { ...c, messages: [...c.messages, msg] } : c)));
    this.newMessage = '';
    this.scrollPending = true;
  }

  private patchActive(patch: Partial<ChatRoom>): void {
    const id = this.activeChatId();
    this.chatRooms.update((rooms) => rooms.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  }

  togglePin(): void {
    this.patchActive({ pinned: !this.activeChat()?.pinned });
  }

  archiveChat(): void {
    this.patchActive({ archived: true });
    const rest = this.chatRooms().filter((c) => !c.archived);
    if (rest.length) this.activeChatId.set(rest[0].id);
    else {
      this.activeChatId.set(null);
      this.showChatView = false;
    }
  }

  restoreChat(): void {
    this.patchActive({ archived: false });
  }

  deleteChat(): void {
    this.confirmation.confirm({
      message: `Are you sure you want to delete "${this.activeChat()?.name}"? This action cannot be undone.`,
      header: 'Delete Chat',
      rejectButtonProps: { label: 'Cancel', severity: 'secondary', outlined: true },
      acceptButtonProps: { label: 'Delete', severity: 'danger' },
      accept: () => {
        const rest = this.chatRooms().filter((c) => c.id !== this.activeChatId());
        this.chatRooms.set(rest);
        if (rest.length) this.activeChatId.set(rest[0].id);
        else {
          this.activeChatId.set(null);
          this.showChatView = false;
        }
      },
    });
  }

  toggleContactInfo(): void {
    const chat = this.activeChat();
    if (chat?.type === 'individual') {
      if (this.showUserProfile) this.closeUserProfile();
      else {
        const p = chat.participants?.[0];
        if (p) this.openUserProfile(p.id);
      }
    } else {
      this.showContactInfo = !this.showContactInfo;
      this.showUserProfile = false;
    }
  }

  openUserProfile(id: number | 'me'): void {
    if (id === 'me') return;
    this.selectedUserId.set(Number(id));
    this.showUserProfile = true;
    this.showContactInfo = false;
  }

  closeUserProfile(): void {
    this.showUserProfile = false;
    this.selectedUserId.set(null);
  }
}
