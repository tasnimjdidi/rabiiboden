// src/app/components/shared/chatbot.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MockDataService } from '../../services/mock-data.service';
import { ChatMessage } from '../../models/models';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
<div class="chatbot-panel">
  <div class="chatbot-window" *ngIf="isOpen">
    <div class="chatbot-header">
      <div class="chatbot-avatar">🤖</div>
      <div>
        <h4>SmartDelivery</h4>
        <p>● Online — Ask me anything</p>
      </div>
      <button class="close-chat-btn" (click)="isOpen = false">✕</button>
    </div>

    <div class="chatbot-messages" #messagesContainer>
      <div *ngFor="let m of messages" [class]="'chat-msg ' + m.role">
        {{ m.content }}
      </div>
      <div class="chat-msg bot typing" *ngIf="typing">
        <span class="dot"></span><span class="dot"></span><span class="dot"></span>
      </div>
    </div>

    <div class="chatbot-suggestions">
      <span class="suggestion-chip" *ngFor="let s of suggestions" (click)="sendMessage(s)">{{ s }}</span>
    </div>

    <div class="chatbot-input">
      <input [(ngModel)]="inputText" placeholder="Ask about deliveries..." (keyup.enter)="sendMessage(inputText)" />
      <button class="btn btn-primary btn-sm" (click)="sendMessage(inputText)" [disabled]="!inputText.trim()">↑</button>
    </div>
  </div>

  <button class="chatbot-toggle" (click)="isOpen = !isOpen" [title]="isOpen ? 'Close Assistant' : 'Open Assistant'">
    <span *ngIf="!isOpen">🤖</span>
    <span *ngIf="isOpen">✕</span>
  </button>
</div>
  `,
  styles: [`
.close-chat-btn {
  margin-left: auto; background: rgba(255,255,255,0.1); border: none; color: white;
  width: 28px; height: 28px; border-radius: 50%; cursor: pointer; font-size: 13px;
  display: flex; align-items: center; justify-content: center;
}
.close-chat-btn:hover { background: rgba(255,255,255,0.2); }
.typing { display: flex !important; gap: 4px; align-items: center; padding: 10px 14px; }
.dot {
  width: 7px; height: 7px; border-radius: 50%; background: #94A3B8;
  animation: typingDot 1.2s infinite;
}
.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; }
  `]
})
export class ChatbotComponent implements OnInit {
  isOpen = false;
  inputText = '';
  typing = false;
  messages: ChatMessage[] = [];

  suggestions = [
    'Generate delivery report for today',
    'Which driver completed the most?',
    'Show delayed deliveries',
    'How many in transit?',
  ];

  private aiResponses: { [key: string]: string } = {};

  constructor(private mockData: MockDataService) {}

  ngOnInit(): void {
    const deliveries = this.mockData.getDeliveries();
    const drivers = this.mockData.getDrivers();
    const topDriver = drivers.sort((a, b) => b.deliveriesCompleted - a.deliveriesCompleted)[0];
    const inTransit = deliveries.filter(d => d.status === 'in_transit' || d.status === 'assigned');
    const pending = deliveries.filter(d => d.status === 'pending');
    const delivered = deliveries.filter(d => d.status === 'delivered');

    this.aiResponses = {
      'generate delivery report': `📊 Here's today's summary:\n• Total: ${deliveries.length} deliveries\n• ✅ Delivered: ${delivered.length}\n• 🚚 In Transit: ${inTransit.length}\n• ⏳ Pending: ${pending.length}\n• ⭐ Top driver: ${topDriver?.name}`,
      'most deliveries': `🏆 ${topDriver?.name} has completed the most deliveries — ${topDriver?.deliveriesCompleted} total with a ${topDriver?.rating}⭐ rating. Outstanding performance!`,
      'delayed deliveries': pending.length > 0
        ? `⚠️ ${pending.length} delivery(ies) are pending assignment:\n${pending.map(d => `• ${d.trackingNumber} — ${d.clientName}`).join('\n')}\n\nRecommendation: Assign to available drivers immediately.`
        : `✅ Great news! No delayed deliveries at this time. All orders are progressing on schedule.`,
      'in transit': `🚚 Currently ${inTransit.length} deliveries in transit:\n${inTransit.map(d => `• ${d.trackingNumber} — ${d.driverName || 'No driver'} → ${d.deliveryAddress.split(',')[1]?.trim() || d.deliveryAddress}`).join('\n')}`,
      'driver': `👥 Driver status:\n${drivers.map(d => `• ${d.name}: ${d.status} (${d.deliveriesCompleted} completed, ${d.rating}⭐)`).join('\n')}`,
      'optimize': `🤖 Route Analysis: I can optimize ${pending.length + inTransit.length} active deliveries. Estimated savings: ~42 minutes and 15 DT in fuel. Go to Route Optimization to apply.`,
      'hello': `👋 Hi! I'm your SmartDelivery assistant. I can help you with:\n• Delivery reports & insights\n• Driver performance analysis\n• Route optimization suggestions\n• Delayed delivery alerts\n\nWhat would you like to know?`,
      'help': `🤖 I can help you with:\n• "Generate delivery report"\n• "Which driver completed the most?"\n• "Show delayed deliveries"\n• "How many in transit?"\n• "Optimize routes"\n• "Driver status"`,
    };

    this.addBotMessage(`👋 Hello! I'm your SmartDelivery Assistant. I have access to your real-time delivery data. Ask me anything!`);
  }

  sendMessage(text: string): void {
    if (!text?.trim()) return;
    this.messages.push({ role: 'user', content: text, timestamp: new Date() });
    this.inputText = '';
    this.typing = true;
    setTimeout(() => {
      this.typing = false;
      this.addBotMessage(this.getResponse(text));
    }, 800 + Math.random() * 600);
  }

  private getResponse(input: string): string {
    const lower = input.toLowerCase();
    for (const key of Object.keys(this.aiResponses)) {
      if (lower.includes(key)) return this.aiResponses[key];
    }
    return `🤖 I processed your query: "${input}"\n\nBased on current data, all systems are operating normally. For specific insights, try asking:\n• "Generate delivery report"\n• "Show delayed deliveries"\n• "Driver performance"`;
  }

  private addBotMessage(content: string): void {
    this.messages.push({ role: 'bot', content, timestamp: new Date() });
  }
}
