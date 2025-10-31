const canvas = document.getElementById('matrixCanvas');
        const ctx = canvas.getContext('2d');
        const centerContent = document.getElementById('centerContent');

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const matrixChars = 'Happy birthday mey mey mey˙✧˖°📷 ༘ ⋆｡˚✩ ♬ ₊.🎧⋆☾⋆⁺₊✧';
        const chars = matrixChars.split('');

        const fontSize = 16;
        const columns = canvas.width / fontSize;
        const drops = [];

        for (let i = 0; i < columns; i++) {
            drops[i] = Math.floor(Math.random() * -100);
        }

        // Animation sequence
        const sequence = [
            { duration: 3000, type: 'number', text: '3', color: '#ff0090d7' },
            { duration: 1000, type: 'number', text: '2', color: '#00ffff' },
            { duration: 1000, type: 'number', text: '1', color: '#ff003cff' },
            { duration: 4000, type: 'message', text: 'HAPPY BIRTHDAY <br> TO ME', color: '#00eaffff' },
            { duration: 3000, type: 'date', text: '16.11.2005 <br> ❤️ <br> 16.11.2025', color: 'linear-gradient(to right, #ff1493, #f047ffff, #3700ffff)' },
            { duration: 3000, type: 'year', text:'20 years', color: 'blue'},
            { duration: 3000, type: 'cake', text: '🎂', color: '#9370db' }
            
        ];

        let currentStage = 0;
        let stageStartTime = Date.now();

        function updateCenterContent() {
            if (currentStage >= sequence.length) return;

            const stage = sequence[currentStage];
            const elapsed = Date.now() - stageStartTime;

            if (elapsed >= stage.duration) {
                currentStage++;
                if (currentStage < sequence.length) {
                    stageStartTime = Date.now();
                    showStage(currentStage);
                }
            }
        }

        function showStage(index) {
            const stage = sequence[index];
            centerContent.classList.remove('show');
            
            setTimeout(() => {
                centerContent.className = 'center-content';
                centerContent.innerHTML = '';

                if (stage.type === 'number') {
                    centerContent.innerHTML = `<div class="number" style="color: ${stage.color}">${stage.text}</div>`;
                } else if (stage.type === 'cake') {
                    centerContent.innerHTML = `<div class="cake">${stage.text}</div>`;
                } else if (stage.type === 'date') {
                    centerContent.innerHTML = `<div class="date" style="background: ${stage.color}; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">${stage.text}</div>`;
                } else if (stage.type === 'message') {
                    centerContent.innerHTML = `<div class="message" style="color: ${stage.color}">${stage.text}</div>`;
                }else if(stage.type === 'year'){
                    centerContent.innerHTML =`<div class="year" style="color:${stage.color}">${stage.text}</div>`;
                }

                centerContent.classList.add('show');
            }, 100);
        }

        function draw() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.font = fontSize + 'px monospace';

            for (let i = 0; i < drops.length; i++) {
                const char = chars[Math.floor(Math.random() * chars.length)];
                
                const brightness = Math.random();
                const colors = ['#003300', '#005500', '#007700', '#009900', '#00bb00', '#00ff00'];
                const colorIndex = Math.floor(brightness * colors.length);
                ctx.fillStyle = colors[colorIndex];

                if (brightness > 0.95) {
                    ctx.fillStyle = '#ffffff';
                }

                const x = i * fontSize;
                const y = drops[i] * fontSize;
                ctx.fillText(char, x, y);

                if (y > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }

                drops[i]++;
            }

            updateCenterContent();
        }

        showStage(0);
        setInterval(draw, 10);

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });