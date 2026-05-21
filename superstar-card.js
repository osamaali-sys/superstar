(() => {
  console.log('Superstar Card loading...');

  class SuperstarCard extends HTMLElement {
    constructor() {
      super();
      this._hass = null;
      this._config = null;
      this._data = null;
    }

    set hass(hass) {
      if (!this._hass) {
        this._hass = hass;
      } else if (hass) {
        this._hass = hass;
      }
      if (this._config) {
        this.render();
      }
    }

    setConfig(config) {
      if (!config) {
        throw new Error('Invalid configuration');
      }
      this._config = config;
      this.loadData();
    }

    async loadData() {
      try {
        const stored = localStorage.getItem('superstar-data');
        this._data = stored ? JSON.parse(stored) : this.getDefaultData();
      } catch (e) {
        console.error('Error loading data:', e);
        this._data = this.getDefaultData();
      }
      this.render();
    }

    getDefaultData() {
      return {
        kids: this._config?.kids || [
          { name: 'Emma', points: 15, emoji: '⭐' },
          { name: 'Liam', points: 22, emoji: '✨' },
          { name: 'Sophia', points: 18, emoji: '🌟' }
        ],
        theme: this._config?.theme || 'bright',
        lastUpdated: new Date().toISOString()
      };
    }

    saveData() {
      try {
        localStorage.setItem('superstar-data', JSON.stringify(this._data));
      } catch (e) {
        console.error('Error saving data:', e);
        alert('Could not save data. Storage might be full.');
      }
    }

    addPoints(index, amount) {
      if (this._data.kids[index]) {
        this._data.kids[index].points += amount;
        this._data.lastUpdated = new Date().toISOString();
        this.saveData();
        this.render();
      }
    }

    removeKid(index) {
      if (confirm(`Remove ${this._data.kids[index].name}?`)) {
        this._data.kids.splice(index, 1);
        this.saveData();
        this.render();
      }
    }

    addNewKid() {
      const name = prompt('Enter child name:');
      if (name && name.trim()) {
        this._data.kids.push({
          name: name.trim(),
          points: 0,
          emoji: ['⭐', '✨', '🌟', '💫', '🎯'][Math.floor(Math.random() * 5)]
        });
        this.saveData();
        this.render();
      }
    }

    resetAll() {
      if (confirm('Reset all points to 0? This cannot be undone.')) {
        this._data.kids.forEach(kid => kid.points = 0);
        this._data.lastUpdated = new Date().toISOString();
        this.saveData();
        this.render();
      }
    }

    render() {
      if (!this._data) return;

      this.innerHTML = `
        <style>
          ${this.getStyles()}
        </style>
        <div class="superstar-container">
          <div class="superstar-header">
            <h1 class="superstar-title">⭐ Superstar Points ⭐</h1>
            <div class="superstar-actions">
              <button class="action-btn" onclick="this.getRootNode().host.addNewKid()" title="Add new child">
                ➕ Add Child
              </button>
              <button class="action-btn reset-btn" onclick="this.getRootNode().host.resetAll()" title="Reset all points">
                🔄 Reset All
              </button>
            </div>
          </div>

          <div class="kids-grid">
            ${this._data.kids.map((kid, idx) => `
              <div class="kid-card">
                <div class="kid-header">
                  <span class="kid-emoji">${kid.emoji}</span>
                  <h2 class="kid-name">${kid.name}</h2>
                  <button class="remove-btn" onclick="this.getRootNode().host.removeKid(${idx})" title="Remove">
                    ✕
                  </button>
                </div>

                <div class="points-display">
                  <div class="points-number">${kid.points}</div>
                  <div class="points-label">POINTS</div>
                </div>

                <div class="progress-bar">
                  <div class="progress-fill" style="width: ${Math.min((kid.points / 50) * 100, 100)}%"></div>
                </div>

                <div class="button-group">
                  <button class="point-btn minus-btn" onclick="this.getRootNode().host.addPoints(${idx}, -5)">
                    ➖ -5
                  </button>
                  <button class="point-btn plus-btn" onclick="this.getRootNode().host.addPoints(${idx}, +1)">
                    ➕ +1
                  </button>
                  <button class="point-btn plus-btn big" onclick="this.getRootNode().host.addPoints(${idx}, +5)">
                    ⬆️ +5
                  </button>
                </div>

                <div class="kid-stats">
                  <span class="stat-label">Lvl: ${Math.floor(kid.points / 25) + 1}</span>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="superstar-footer">
            <small class="last-updated">
              Last updated: ${new Date(this._data.lastUpdated).toLocaleString()}
            </small>
          </div>
        </div>
      `;
    }

    getStyles() {
      return `
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .superstar-container {
          padding: 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 12px;
          color: #333;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .superstar-header {
          text-align: center;
          margin-bottom: 30px;
          background: rgba(255, 255, 255, 0.95);
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }

        .superstar-title {
          font-size: 2.5em;
          margin-bottom: 15px;
          background: linear-gradient(45deg, #667eea, #764ba2, #f093fb);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .superstar-actions {
          display: flex;
          gap: 10px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .action-btn {
          padding: 10px 20px;
          border: none;
          border-radius: 8px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          font-size: 1em;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 10px rgba(102, 126, 234, 0.3);
        }

        .action-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(102, 126, 234, 0.5);
        }

        .action-btn:active {
          transform: translateY(0);
        }

        .reset-btn {
          background: linear-gradient(135deg, #f093fb, #f5576c);
        }

        .reset-btn:hover {
          box-shadow: 0 6px 15px rgba(245, 87, 108, 0.5);
        }

        .kids-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          margin-bottom: 20px;
        }

        .kid-card {
          background: white;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
          transition: all 0.3s ease;
          position: relative;
        }

        .kid-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);
        }

        .kid-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .kid-emoji {
          font-size: 2.5em;
        }

        .kid-name {
          flex: 1;
          margin-left: 15px;
          font-size: 1.5em;
          color: #333;
        }

        .remove-btn {
          background: #ff6b6b;
          color: white;
          border: none;
          border-radius: 50%;
          width: 32px;
          height: 32px;
          font-size: 1.2em;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .remove-btn:hover {
          background: #ff5252;
          transform: scale(1.1);
        }

        .points-display {
          text-align: center;
          margin: 20px 0;
          padding: 15px;
          background: linear-gradient(135deg, #667eea15, #764ba215);
          border-radius: 10px;
        }

        .points-number {
          font-size: 3.5em;
          font-weight: 700;
          color: #667eea;
          line-height: 1;
        }

        .points-label {
          font-size: 0.9em;
          color: #666;
          margin-top: 5px;
          font-weight: 600;
          letter-spacing: 2px;
        }

        .progress-bar {
          width: 100%;
          height: 12px;
          background: #e0e0e0;
          border-radius: 10px;
          overflow: hidden;
          margin: 15px 0;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #667eea, #764ba2);
          transition: width 0.3s ease;
          border-radius: 10px;
        }

        .button-group {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin: 15px 0;
        }

        .button-group .big {
          grid-column: 1 / -1;
        }

        .point-btn {
          padding: 12px 16px;
          border: none;
          border-radius: 8px;
          font-size: 0.95em;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          color: white;
        }

        .plus-btn {
          background: linear-gradient(135deg, #667eea, #764ba2);
          box-shadow: 0 4px 10px rgba(102, 126, 234, 0.3);
        }

        .plus-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(102, 126, 234, 0.5);
        }

        .plus-btn:active {
          transform: translateY(0);
        }

        .minus-btn {
          background: linear-gradient(135deg, #f5576c, #f093fb);
          box-shadow: 0 4px 10px rgba(245, 87, 108, 0.3);
        }

        .minus-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(245, 87, 108, 0.5);
        }

        .minus-btn:active {
          transform: translateY(0);
        }

        .kid-stats {
          text-align: center;
          margin-top: 15px;
          font-size: 0.9em;
          color: #666;
        }

        .stat-label {
          display: inline-block;
          background: #f0f0f0;
          padding: 5px 12px;
          border-radius: 20px;
          font-weight: 600;
        }

        .superstar-footer {
          text-align: center;
          background: rgba(255, 255, 255, 0.5);
          padding: 15px;
          border-radius: 8px;
          margin-top: 20px;
        }

        .last-updated {
          color: rgba(255, 255, 255, 0.9);
          font-size: 0.85em;
        }

        @media (max-width: 600px) {
          .superstar-container {
            padding: 15px;
          }

          .superstar-title {
            font-size: 1.8em;
          }

          .kids-grid {
            grid-template-columns: 1fr;
          }

          .kid-name {
            font-size: 1.2em;
          }

          .points-number {
            font-size: 2.5em;
          }

          .button-group {
            grid-template-columns: 1fr;
          }

          .button-group .big {
            grid-column: 1;
          }

          .superstar-actions {
            flex-direction: column;
          }

          .action-btn {
            width: 100%;
          }
        }
      `;
    }

    getCardSize() {
      return 4;
    }

    static getConfigElement() {
      return document.createElement('superstar-card-editor');
    }

    static getStubConfig() {
      return {
        points_per_level: 25,
        kids: [
          { name: 'Child 1', points: 0, emoji: '⭐' },
          { name: 'Child 2', points: 0, emoji: '✨' }
        ]
      };
    }
  }

  customElements.define('superstar-card', SuperstarCard);
  
  setTimeout(() => {
    if (customElements.get('superstar-card')) {
      console.log('✓ Superstar Card registered successfully');
    } else {
      console.error('✗ Superstar Card registration failed');
    }
  }, 100);
})();