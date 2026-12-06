/* ==========================================================================
   البخت — القرى
   --------------------------------------------------------------------------
   القرية = بيانات، مش كود. عشان نضيف قرية تانية (ألف ليلة وليلة، حكايات النيل)
   بنكتب بيانات هنا وبس: الاسم، العالم، والمباني بتكاليفها.
   القرية الأولى بتاخد أساميها وتكاليفها من config.js زي ما هي (مفيش رقم بيتغير هنا).
   ========================================================================== */

var VILLAGES = [
  {
    id: 'haret-el-ons',
    name: 'حارة الونس',
    world: 'حكايات الحارة',
    sky: 'bakht-sky.jpg',
    fromConfig: true,          // الأسماء والتكاليف من CONFIG.village.buildings
    // مكان كل مبنى في الشارع وهو بتنزل تحت: ناحية (يمين/شمال) وحجم (قريب/بعيد)
    lots: [
      { side: 'right', size: 'near' },
      { side: 'left',  size: 'far'  },
      { side: 'right', size: 'far'  },
      { side: 'left',  size: 'near' },
      { side: 'right', size: 'near' },
      { side: 'left',  size: 'far'  }
    ]
  }

  /* ------------------------------------------------------------------------
     القرية الجاية بتبقى كده، وبس:

     ,{
       id: 'alf-leila',
       name: 'حكايات ألف ليلة',
       world: 'جن وسلاطين',
       sky: 'alf-leila-sky.jpg',
       buildings: [
         { id: 'sultan', name: 'قصر السلطان', art: 'sultan', costs: [900, 1400, 2100, 3000, 4200], side: 'right', size: 'near' },
         { id: 'genie',  name: 'قلة الجن',    art: 'genie',  costs: [900, 1400, 2100, 3000, 4200], side: 'left',  size: 'far'  }
       ]
     }
     ------------------------------------------------------------------------ */
];

function activeVillage() { return VILLAGES[0]; }

function villageBuildings(v) {
  v = v || activeVillage();
  if (v.buildings) return v.buildings;
  if (!v.fromConfig) { v.buildings = []; return v.buildings; }
  v.buildings = CONFIG.village.buildings.map(function (b, i) {
    var lot = (v.lots && v.lots[i]) || {};
    return {
      id: b.id,
      name: b.name,
      costs: b.costs,
      art: b.id,
      side: lot.side || 'right',
      size: lot.size || 'near'
    };
  });
  return v.buildings;
}
