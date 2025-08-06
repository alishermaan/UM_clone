 const circle = document.getElementById('circle');
  const hoverTargets = document.querySelectorAll('.hover-target');

  // Track mouse movement
  document.addEventListener('mousemove', (e) => {
    circle.style.left = `${e.clientX}px`;
    circle.style.top = `${e.clientY}px`;
  });

  // Add hover events to targets
  hoverTargets.forEach(target => {
    target.addEventListener('mouseenter', () => {
      circle.style.transform = 'scale(2)';
    });

    target.addEventListener('mouseleave', () => {
      circle.style.transform = 'scale(1)';
    });
  });

  let percentEl = document.getElementById('percent');
  
    let percent = 0;
    let percentTarget = 48;
    let percentInterval = setInterval(() => {
      percent++;
      percentEl.textContent = percent;
      if (percent >= percentTarget) clearInterval(percentInterval);
    }, 30);


    
  let percentEl1 = document.getElementById('percent1');
  
    let percent1 = 0;
    let percentTarget1 = 12;
    let percentInterval1 = setInterval(() => {
      percent1++;
      percentEl1.textContent = percent1;
      if (percent1 >= percentTarget1) clearInterval(percentInterval1);
    }, 30);

    // Animate Pounds Counter
    let poundsEl = document.getElementById('pounds');
    let pounds = 0;
    let poundsTarget = 200;
    let poundsInterval = setInterval(() => {
      pounds++;
      poundsEl.textContent = pounds;
      if (pounds >= poundsTarget) clearInterval(poundsInterval);
    }, 20);



       // Animate Pounds Counter
    let poundsEl1 = document.getElementById('pounds1');
    let pounds1 = 0;
    let poundsTarget1 = 232;
    let poundsInterval1 = setInterval(() => {
      pounds1++;
      poundsEl1.textContent = pounds1;
      if (pounds1 >= poundsTarget1) clearInterval(poundsInterval1);
    }, 20);


    let percentEl2 = document.getElementById('percent2');
  
    let percent2 = 0;
    let percentTarget2 = 40;
    let percentInterval2 = setInterval(() => {
      percent2++;
      percentEl2.textContent = percent2;
      if (percent2 >= percentTarget2) clearInterval(percentInterval2);
    }, 30);


    let percentEl3 = document.getElementById('percent3');
  
    let percent3 = 0;
    let percentTarget3 = 13;
    let percentInterval3 = setInterval(() => {
      percent3++;
      percentEl3.textContent = percent3;
      if (percent3 >= percentTarget3) clearInterval(percentInterval3);
    }, 30);


      let percentEl51 = document.getElementById('percent51');
  
    let percent51 = 0;
    let percentTarget51 = 280;
    let percentInterval51 = setInterval(() => {
      percent51++;
      percentEl51.textContent = percent51;
      if (percent51 >= percentTarget51) clearInterval(percentInterval51);
    }, 30);


      let percentEl52 = document.getElementById('percent52');
  
    let percent52 = 0;
    let percentTarget52 = 32;
    let percentInterval52 = setInterval(() => {
      percent52++;
      percentEl52.textContent = percent52;
      if (percent52 >= percentTarget52) clearInterval(percentInterval52);
    }, 30);


      let percentEl53 = document.getElementById('percent53');
  
    let percent53 = 0;
    let percentTarget53 = 100;
    let percentInterval53 = setInterval(() => {
      percent53++;
      percentEl53.textContent = percent53;
      if (percent53 >= percentTarget53) clearInterval(percentInterval53);
    }, 30);


      let percentEl54 = document.getElementById('percent54');
  
    let percent54 = 0;
    let percentTarget54 = 98;
    let percentInterval54 = setInterval(() => {
      percent54++;
      percentEl54.textContent = percent54;
      if (percent54 >= percentTarget54) clearInterval(percentInterval54);
    }, 30);

      let percentEl55 = document.getElementById('percent55');
  
    let percent55 = 0;
    let percentTarget55 = 44;
    let percentInterval55 = setInterval(() => {
      percent55++;
      percentEl55.textContent = percent55;
      if (percent55 >= percentTarget55) clearInterval(percentInterval55);
    }, 30);

