/* Shipping states map + lookup. The list in #shipList (index.html) is the only
   source of truth; this file draws the tile map and the dropdown from it. */
(function () {
  var list = document.getElementById('shipList');
  var tilesEl = document.getElementById('shipTiles');
  var pick = document.getElementById('shipPick');
  var answer = document.getElementById('shipAnswer');
  if (!list || !tilesEl || !pick || !answer) return;

  var NAMES = {AK:'Alaska',AL:'Alabama',AR:'Arkansas',AZ:'Arizona',CA:'California',CO:'Colorado',CT:'Connecticut',DC:'Washington, D.C.',DE:'Delaware',FL:'Florida',GA:'Georgia',HI:'Hawaii',IA:'Iowa',ID:'Idaho',IL:'Illinois',IN:'Indiana',KS:'Kansas',KY:'Kentucky',LA:'Louisiana',MA:'Massachusetts',MD:'Maryland',ME:'Maine',MI:'Michigan',MN:'Minnesota',MO:'Missouri',MS:'Mississippi',MT:'Montana',NC:'North Carolina',ND:'North Dakota',NE:'Nebraska',NH:'New Hampshire',NJ:'New Jersey',NM:'New Mexico',NV:'Nevada',NY:'New York',OH:'Ohio',OK:'Oklahoma',OR:'Oregon',PA:'Pennsylvania',RI:'Rhode Island',SC:'South Carolina',SD:'South Dakota',TN:'Tennessee',TX:'Texas',UT:'Utah',VA:'Virginia',VT:'Vermont',WA:'Washington',WI:'Wisconsin',WV:'West Virginia',WY:'Wyoming'};
  // [state, row, column] on a 12 x 8 tile grid
  var GRID = [
    ['AK',0,0],['ME',0,11],
    ['WI',1,5],['VT',1,10],['NH',1,11],
    ['WA',2,1],['ID',2,2],['MT',2,3],['ND',2,4],['MN',2,5],['IL',2,6],['MI',2,7],['NY',2,9],['MA',2,10],
    ['OR',3,1],['NV',3,2],['WY',3,3],['SD',3,4],['IA',3,5],['IN',3,6],['OH',3,7],['PA',3,8],['NJ',3,9],['CT',3,10],['RI',3,11],
    ['CA',4,1],['UT',4,2],['CO',4,3],['NE',4,4],['MO',4,5],['KY',4,6],['WV',4,7],['VA',4,8],['MD',4,9],['DE',4,10],
    ['AZ',5,2],['NM',5,3],['KS',5,4],['AR',5,5],['TN',5,6],['NC',5,7],['SC',5,8],['DC',5,9],
    ['OK',6,4],['LA',6,5],['MS',6,6],['AL',6,7],['GA',6,8],
    ['HI',7,0],['TX',7,4],['FL',7,9]
  ];

  var on = {}, liBy = {}, tileBy = {};
  Array.prototype.forEach.call(list.querySelectorAll('li[data-state]'), function (li) {
    var c = li.getAttribute('data-state'); on[c] = true; liBy[c] = li;
  });

  var countEl = document.getElementById('shipCount');
  if (countEl) countEl.textContent = Object.keys(on).filter(function (c) { return c !== 'DC'; }).length;

  GRID.forEach(function (g) {
    var c = g[0], t = document.createElement('div');
    t.className = 'ship-tile' + (on[c] ? ' is-on' : '');
    t.textContent = c;
    t.title = NAMES[c] + (on[c] ? ': we ship here' : ': not currently available');
    t.style.gridRow = g[1] + 1; t.style.gridColumn = g[2] + 1;
    if (on[c]) {
      t.addEventListener('mouseenter', function () { highlight(c); });
      t.addEventListener('mouseleave', function () { highlight(pick.value && on[pick.value] ? pick.value : null); });
      t.addEventListener('click', function () { pick.value = c; show(c); });
    }
    tilesEl.appendChild(t); tileBy[c] = t;
  });

  Object.keys(NAMES).sort(function (a, b) { return NAMES[a].localeCompare(NAMES[b]); }).forEach(function (c) {
    var o = document.createElement('option'); o.value = c; o.textContent = NAMES[c]; pick.appendChild(o);
  });

  function highlight(c) {
    Object.keys(liBy).forEach(function (k) { liBy[k].classList.toggle('is-hl', k === c); });
    Object.keys(tileBy).forEach(function (k) { tileBy[k].classList.toggle('is-hl', k === c); });
  }
  function show(c) {
    highlight(on[c] ? c : null);
    if (!c) { answer.className = 'ship-answer'; answer.textContent = 'Choose a state to see if we ship there.'; return; }
    if (on[c]) { answer.className = 'ship-answer is-yes'; answer.textContent = 'Yes, we ship to ' + NAMES[c] + '.'; }
    else { answer.className = 'ship-answer'; answer.textContent = 'We do not currently ship to ' + NAMES[c] + '.'; }
  }
  pick.addEventListener('change', function () { show(pick.value); });
})();
