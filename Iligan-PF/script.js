 <script>
        const player = document.getElementById('player');
        const xDisplay = document.getElementById('x-val');
        const yDisplay = document.getElementById('y-val');

        let x = 180;
        let y = 180;
        const step = 20;
        const size = 40;
        const limit = 400 - size;

       

            player.style.top = y + 'px';
            player.style.left = x + 'px';

          
            xDisplay.innerText = x;
            yDisplay.innerText = y;


    if (key === 'ArrowUp')    move('up');
    if (key === 'ArrowDown')  move('down');
    if (key === 'ArrowLeft')  move('left');
    if (key === 'ArrowRight') move('right');

    </script>