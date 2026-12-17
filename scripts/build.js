// ==================== motherboard ====================

let motherboardListHTML = '';

motherboard.forEach ((product) => {
  motherboardListHTML += `
    <li class="motherboard-container js-motherboard-container motherboard-container-${product.socket}">
      <button class="options-list-button motherboard-button js-motherboard-button" aria-pressed="false">
      ${product.name} (${product.socket} Socket) (${product.size})
      </button>
      <p class="motherboard-info">
      ${product.info} <br> Price: &#x20B9; ${formatCurrency(product.price)}
      </p> 
    </li>
  `;
});

document.querySelector('.js-motherboard-options').innerHTML = motherboardListHTML;

const socketSelectorElements = document.querySelectorAll('input[name="socket-selector"]');
const motherboardContainers = document.querySelectorAll('.js-motherboard-container');

socketSelectorElements.forEach ((radioButton) => {
  radioButton.addEventListener('change', 
  function rendList () {
    motherboardContainers.forEach ((container) => {
      if(container.classList.contains(`motherboard-container-${this.value}`)) {
        container.style.display = "block";
      } else {
        container.style.display = "none";
      };  
    });
  });    
});

const motherboardListButtons = document.querySelectorAll('.js-motherboard-button');

motherboardListButtons.forEach ((button) => {
  button.addEventListener('click',() => {
    motherboardListButtons.forEach ((button) => {
      if (button.classList.contains('selected-motherboard')) {
        button.classList.remove('selected-motherboard');
        button.classList.add('motherboard-button');
        button.setAttribute('aria-pressed', "false");
      }
    });
    button.classList.add('selected-motherboard');
    button.classList.remove('motherboard-button');
    button.setAttribute('aria-pressed', "true");
  })
});

let motherboardCost = 0;

const motherboardSidebarBtn = document.querySelector('.js-motherboard-sidebar-container');

motherboard.forEach ((product) => {
  motherboardListButtons.forEach ((button) => {
    button.addEventListener('click', () => {
      if ([product.name, product.socket, product.size].every(value => button.textContent.includes(value))) {
        motherboardCost = product.price;
        costCalculations ();
        
        motherboardSidebarBtn.innerHTML = '<div class="spinner" aria-label="loading image"></div><p>Loading image...</p>';

        const motherboardImg = new Image();
        motherboardImg.alt = "selected motherboard";
        motherboardImg.onload = () => {
          motherboardSidebarBtn.innerHTML = "";
          motherboardSidebarBtn.appendChild(motherboardImg);
        }
        motherboardImg.onerror = () => {
          motherboardSidebarBtn.innerHTML = '<div class="image-error" aria-label="failed to load image">X</div><p>Failed to load image!</p>'
        }

        motherboardImg.src = product.image;
      }
    });
   });
});
/*
document.querySelector('.js-motherboard-sidebar-container').addEventListener('click', () => {
  document.querySelector('.js-motherboard-section').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
})
*/
// ==================== processor ====================

let processorListHTML = '';

processor.forEach ((product) => {
  processorListHTML += `
    <li class="cpu-container js-cpu-container cpu-container-${product.socket}">
      <button class="options-list-button cpu-button js-cpu-button" aria-pressed="false">
        ${product.brand} ${product.name} ${product.core} (${product.socket})
      </button>
      <p class="cpu-info">
        ${product.info} 
        <br> Power: ${product.power}
        <br> Price: &#x20B9; ${formatCurrency(product.price)}
      </p>
    </li>
  `
});

document.querySelector('.js-cpu-options').innerHTML = processorListHTML;

const cpuContainers = document.querySelectorAll('.js-cpu-container');

socketSelectorElements.forEach ((radioButton) => {
  radioButton.addEventListener('change', 
  function rendList () {
    cpuContainers.forEach ((container) => {
      if(container.classList.contains(`cpu-container-${this.value}`)) {
        container.style.display = "block";
      } else {
        container.style.display = "none";
      };  
    });
  });    
});

const cpuListButtons = document.querySelectorAll('.js-cpu-button');

cpuListButtons.forEach ((button) => {
  button.addEventListener('click',() => {
    cpuListButtons.forEach ((button) => {
      if (button.classList.contains('selected-cpu')) {
        button.classList.remove('selected-cpu');
        button.classList.add('cpu-button');
        button.setAttribute('aria-pressed', "false");
      }
    });
    button.classList.add('selected-cpu');
    button.classList.remove('cpu-button');
    button.setAttribute('aria-pressed', "true");
  })
});

let processorCost = 0;

const cpuSidebarBtn = document.querySelector('.js-cpu-sidebar-container');

processor.forEach ((product) => {
  cpuListButtons.forEach ((button) => {
    button.addEventListener ('click', () => {
      if ([product.brand, product.name, product.core, product.socket].every(value => button.textContent.includes(value))) {
        processorCost = product.price;
        costCalculations ();
        
        cpuSidebarBtn.innerHTML = '<div class="spinner" aria-label="loading image"></div><p>Loading image...</p>';

        const cpuImg = new Image();
        cpuImg.alt = "selected processor";
        cpuImg.onload = () => {
          cpuSidebarBtn.innerHTML = "";
          cpuSidebarBtn.appendChild(cpuImg);
        }
        cpuImg.onerror = () => {
          cpuSidebarBtn.innerHTML = '<div class="image-error" aria-label="failed to load image">X</div><p>Failed to load image!</p>'
        }

        cpuImg.src = product.image;
      }
    })
  });
});
/*
document.querySelector('.js-cpu-sidebar-container').addEventListener('click', () => {
  document.querySelector('.js-cpu-section').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
})
*/
// ==================== GPU ====================

let graphicsCardListHTML = '';

graphicsCard.forEach ((product) => {
  graphicsCardListHTML += `
    <li class="gpu-container js-gpu-container gpu-container-${product.brand}">
      <button class="options-list-button gpu-button js-gpu-button" aria-pressed="false">
        ${product.manufacturer} ${product.brand} ${product.name}
      </button>
      <p class="gpu-info">
        ${product.info}, ${product.power}
        <br> Recommended PSU: ${product.psu}
        <br> Price: &#x20B9; ${formatCurrency(product.price)}
      </p>
    </li>
  `;
});

document.querySelector('.js-gpu-options').innerHTML = graphicsCardListHTML;

const GPUSelectorElements = document.querySelectorAll('input[name="gpu-selector"]');
const gpuContainers = document.querySelectorAll('.js-gpu-container');

GPUSelectorElements.forEach ((radioButton) => {
  radioButton.addEventListener('change', 
  function rendList () {
    gpuContainers.forEach ((container) => {
      if(container.classList.contains(`gpu-container-${this.value}`)) {
        container.style.display = "block";
      } else {
        container.style.display = "none";
      };  
    });
  });    
});

const gpuListButtons = document.querySelectorAll('.js-gpu-button');

gpuListButtons.forEach ((button) => {
  button.addEventListener('click',() => {
    gpuListButtons.forEach ((button) => {
      if (button.classList.contains('selected-gpu')) {
        button.classList.remove('selected-gpu');
        button.classList.add('gpu-button');
        button.setAttribute('aria-pressed', "false");
      }
    });
    button.classList.add('selected-gpu');
    button.classList.remove('gpu-button');
    button.setAttribute('aria-pressed', "true");
  });
});

let graphicsCardCost = 0;

const gpuSidebarBtn = document.querySelector('.js-gpu-sidebar-container');

graphicsCard.forEach ((product) => {
  gpuListButtons.forEach ((button) => {
    button.addEventListener ('click', () => {
      if ([product.manufacturer, product.brand, product.name].every(value => button.textContent.includes(value))) {
        graphicsCardCost = product.price;
        costCalculations ();
        
        gpuSidebarBtn.innerHTML = '<div class="spinner" aria-label="loading image"></div><p>Loading image...</p>';

        const gpuImg = new Image();
        gpuImg.alt = "selected graphics card";
        gpuImg.onload = () => {
          gpuSidebarBtn.innerHTML = "";
          gpuSidebarBtn.appendChild(gpuImg);
        }
        gpuImg.onerror = () => {
          gpuSidebarBtn.innerHTML = '<div class="image-error" aria-label="failed to load image">X</div><p>Failed to load image!</p>'
        }

        gpuImg.src = product.image;
      }
    });
  });
});
/*
document.querySelector('.js-gpu-sidebar-container').addEventListener('click', () => {
  document.querySelector('.js-gpu-section').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
})
*/
// ==================== storage ====================

let storageListHTML = '';

storage.forEach ((product) => {
  storageListHTML += `
  <li class="storage-container js-storage-container storage-container-${product.space}">
    <button class="options-list-button storage-button js-storage-button" aria-pressed="false">
      ${product.name} ${product.space} ${product.formFactor} ${product.interface}
    </button>
    <p class="storage-info">
      Price: &#x20B9; ${formatCurrency(product.price)}
    </p>
  </li>
  `
});

document.querySelector('.js-storage-options').innerHTML = storageListHTML;

const storageSizeSelectorElements = document.querySelectorAll('input[name="storage-size-selector"]');
const storageContainers = document.querySelectorAll('.js-storage-container');

storageSizeSelectorElements.forEach ((radioButton) => {
  radioButton.addEventListener('change', 
  function rendList () {
    storageContainers.forEach ((container) => {
      if(container.classList.contains(`storage-container-${this.value}`)) {
        container.style.display = "block";
      } else {
        container.style.display = "none";
      };  
    });
  });    
});

const storageListButtons = document.querySelectorAll('.js-storage-button');
storageListButtons.forEach ((button) => {
  button.addEventListener('click',() => {
    storageListButtons.forEach ((button) => {
      if (button.classList.contains('selected-storage')) {
        button.classList.remove('selected-storage');
        button.classList.add('storage-button');
        button.setAttribute('aria-pressed', "false");
      }
    });
    button.classList.add('selected-storage');
    button.classList.remove('storage-button');
    button.setAttribute('aria-pressed', "true");
  });
});

let storageCost = 0;

const storageSidebarBtn = document.querySelector('.js-storage-sidebar-container');

storage.forEach ((product) => {
  storageListButtons.forEach ((button) => {
    button.addEventListener ('click', () => {
      if ([product.name, product.space, product.formFactor, product.interface].every(value => button.textContent.includes(value))) {
        storageCost = product.price;
        costCalculations ();
      
        storageSidebarBtn.innerHTML = '<div class="spinner" aria-label="loading image"></div><p>Loading image...</p>';

        const storageImg = new Image();
        storageImg.alt = "selected storage";
        storageImg.onload = () => {
          storageSidebarBtn.innerHTML = "";
          storageSidebarBtn.appendChild(storageImg);
        }
        storageImg.onerror = () => {
          storageSidebarBtn.innerHTML = '<div class="image-error" aria-label="failed to load image">X</div><p>Failed to load image!</p>'
        }

        storageImg.src = product.image;
      }
    });
  });
});
/*
document.querySelector('.js-storage-sidebar-container').addEventListener('click', () => {
  document.querySelector('.js-storage-section').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
})
*/
// ==================== RAM ====================

let memoryListHTML = '';

memory.forEach ((product) => {
  memoryListHTML += `
    <li class="ram-container js-ram-container ram-container-${product.type}">
      <button class="options-list-button ram-button js-ram-button" aria-pressed="false">
        ${product.name} ${product.space} ${product.type}
      </button>
      <p class="ram-info">
        ${product.info} <br> Price: &#x20B9; ${formatCurrency(product.price)}
      </p>
    </li>
  `;
});

document.querySelector('.js-memory-options').innerHTML = memoryListHTML;

const RAMSelectorElements = document.querySelectorAll('input[name="ram-selector"]');
const ramContainers = document.querySelectorAll('.js-ram-container');

RAMSelectorElements.forEach ((radioButton) => {
  radioButton.addEventListener('change', 
  function rendList () {
    ramContainers.forEach ((container) => {
      if(container.classList.contains(`ram-container-${this.value}`)) {
        container.style.display = "block";
      } else {
        container.style.display = "none";
      };  
    });
  });    
});

const memoryListButtons = document.querySelectorAll('.js-ram-button');

memoryListButtons.forEach ((button) => {
  button.addEventListener('click',() => {
    memoryListButtons.forEach ((button) => {
      if (button.classList.contains('selected-ram')) {
        button.classList.remove('selected-ram');
        button.classList.add('ram-button');
        button.setAttribute('aria-pressed', "false");
      }
    });
    button.classList.add('selected-ram');
    button.classList.remove('ram-button');
    button.setAttribute('aria-pressed', "true");
  });
});

let memoryCost = 0;

const ramSidebarBtn = document.querySelector('.js-ram-sidebar-container');

memory.forEach ((product) => {
  memoryListButtons.forEach ((button) => {
    button.addEventListener ('click', () => {
      if ([product.name, product.space, product.type].every(value => button.textContent.includes(value))) {
        memoryCost = product.price;
        costCalculations ();
      
        ramSidebarBtn.innerHTML = '<div class="spinner" aria-label="loading image"></div><p>Loading image...</p>';

        const ramImg = new Image();
        ramImg.alt = "selected memory";
        ramImg.onload = () => {
          ramSidebarBtn.innerHTML = "";
          ramSidebarBtn.appendChild(ramImg);
        }
        ramImg.onerror = () => {
          ramSidebarBtn.innerHTML = '<div class="image-error" aria-label="failed to load image">X</div><p>Failed to load image!</p>'
        }

        ramImg.src = product.image;
      }
    });
  });
});
/*
document.querySelector('.js-ram-sidebar-container').addEventListener('click', () => {
  document.querySelector('.js-ram-section').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
})
*/
// ==================== PSU ====================

let  powerSupplyListHTML = '';

powerSupply.forEach ((product) => {
  powerSupplyListHTML += `
  <li class="psu-container">
    <button class="options-list-button psu-button js-psu-button" aria-pressed="false">
      ${product.manufacturer} ${product.name} ${product.wattage} ${product.efficiency} ${product.modular}
    </button>
    <p class="psu-info">
      Price: &#x20B9; ${formatCurrency(product.price)}
    </p>
  </li>
  `
});

document.querySelector('.js-power-supply-options').innerHTML = powerSupplyListHTML;

const powerSupplyListButtons = document.querySelectorAll('.js-psu-button');
powerSupplyListButtons.forEach ((button) => {
  button.addEventListener('click',() => {
    powerSupplyListButtons.forEach ((button) => {
      if (button.classList.contains('selected-psu')) {
        button.classList.remove('selected-psu');
        button.classList.add('psu-button');
        button.setAttribute('aria-pressed', "false");
      }
    });
    button.classList.add('selected-psu');
    button.classList.remove('psu-button');
    button.setAttribute('aria-pressed', "true");
  });
});

let powerSupplyCost = 0;

const psuSidebarBtn = document.querySelector('.js-psu-sidebar-container');

powerSupply.forEach ((product) => {
  powerSupplyListButtons.forEach ((button) => {
    button.addEventListener ('click', () => {
      if ([product.manufacturer, product.name, product.wattage, product.efficiency, product.modular].every(value => button.textContent.includes(value))) {
        powerSupplyCost = product.price;
        costCalculations ();

        psuSidebarBtn.innerHTML = '<div class="spinner" aria-label="loading image"></div><p>Loading image...</p>';

        const psuImg = new Image();
        psuImg.alt = "selected power supply";
        psuImg.onload = () => {
          psuSidebarBtn.innerHTML = "";
          psuSidebarBtn.appendChild(psuImg);
        }
        psuImg.onerror = () => {
          psuSidebarBtn.innerHTML = '<div class="image-error" aria-label="failed to load image">X</div><p>Failed to load image!</p>'
        }

        psuImg.src = product.image;
      }
    });
  });
});
/*
document.querySelector('.js-psu-sidebar-container').addEventListener('click', () => {
  document.querySelector('.js-psu-section').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
})
*/
// ==================== Case ====================

let caseListHTML = '';

caseTower.forEach ((product) => {
  caseListHTML += `
  <li class="case-container">
    <button class="options-list-button case-button js-case-button" aria-pressed="false">
      ${product.name} ${product.type}
    </button>
    <p class="case-info">
      Price: &#x20B9; ${formatCurrency(product.price)}
    </p>
  </li>
  `
});

document.querySelector('.js-case-options').innerHTML = caseListHTML;

const caseListButtons = document.querySelectorAll('.js-case-button');
caseListButtons.forEach ((button) => {
  button.addEventListener('click',() => {
    caseListButtons.forEach ((button) => {
      if (button.classList.contains('selected-case')) {
        button.classList.remove('selected-case');
        button.classList.add('case-button');
        button.setAttribute('aria-pressed', "false");
      }
    });
    button.classList.add('selected-case');
    button.classList.remove('case-button');
    button.setAttribute('aria-pressed', "true");
  });
});

let caseCost = 0 ;

const caseSidebarBtn = document.querySelector('.js-case-sidebar-container');

caseTower.forEach ((product) => {
  caseListButtons.forEach ((button) => {
    button.addEventListener ('click', () => {
      if ([product.name, product.type].every(value => button.textContent.includes(value))) {
        caseCost = product.price;
        costCalculations ();

        caseSidebarBtn.innerHTML = '<div class="spinner" aria-label="loading image"></div><p>Loading image...</p>';

        const caseImg = new Image();
        caseImg.alt = "selected case";
        caseImg.onload = () => {
          caseSidebarBtn.innerHTML = "";
          caseSidebarBtn.appendChild(caseImg);
        }
        caseImg.onerror = () => {
          caseSidebarBtn.innerHTML = '<div class="image-error" aria-label="failed to load image">X</div><p>Failed to load image!</p>'
        }

        caseImg.src = product.image;
      }
    });
  });
});
/*
document.querySelector('.js-case-sidebar-container').addEventListener('click', () => {
  document.querySelector('.js-case-section').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
})
*/
// ==================== Cooler ====================

let coolersListHTML =  '';

coolers.forEach ((product) => {
  coolersListHTML += `
  <li class="cooler-container">
    <button class="options-list-button cooler-button js-cooler-button" aria-pressed="false">
      ${product.manufacturer} ${product.name} 
    </button>
    <p class="cooler-info">
      ${product.info} 
      <br> ${product.tdp} TDP
      <br> Price: &#x20B9; ${formatCurrency(product.price)}
    </p>
  </li>
  `
});

document.querySelector('.js-cooler-options').innerHTML = coolersListHTML;

const coolersListButtons = document.querySelectorAll('.js-cooler-button');

coolersListButtons.forEach ((button) => {
  button.addEventListener('click',() => {
    coolersListButtons.forEach ((button) => {
      if (button.classList.contains('selected-cooler')) {
        button.classList.remove('selected-cooler');
        button.classList.add('cooler-button');
        button.setAttribute('aria-pressed', "false");
      }
    });
    button.classList.add('selected-cooler');
    button.classList.remove('cooler-button');
    button.setAttribute('aria-pressed', "true");
  });
});

let coolerCost = 0;

const coolerSidebarBtn = document.querySelector('.js-cooler-sidebar-container');

coolers.forEach ((product) => {
  coolersListButtons.forEach ((button) => {
    button.addEventListener('click', () => {
      if ([product.manufacturer, product.name].every(value => button.textContent.includes(value))) {
        coolerCost = product.price;
        costCalculations ();

        coolerSidebarBtn.innerHTML = '<div class="spinner" aria-label="loading image"></div><p>Loading image...</p>';

        const coolerImg = new Image();
        coolerImg.alt = "selected cooler";
        coolerImg.onload = () => {
          coolerSidebarBtn.innerHTML = "";
          coolerSidebarBtn.appendChild(coolerImg);
        }
        coolerImg.onerror = () => {
          coolerSidebarBtn.innerHTML = '<div class="image-error" aria-label="failed to load image">X</div><p>Failed to load image!</p>'
        }

        coolerImg.src = product.image;
      }
    });
  });
});
/*
document.querySelector('.js-cooler-sidebar-container').addEventListener('click', () => {
  document.querySelector('.js-cooler-section').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
})
*/
// ==================== Cost Summary ====================

let totalCost = 0;

function costCalculations () {
  totalCost = motherboardCost + processorCost + graphicsCardCost + storageCost + memoryCost + powerSupplyCost + caseCost + coolerCost;
  rendCostTable ();
}

function rendCostTable () {
  let costSummaryHTML = `
  <table aria-labelledby="cost-heading-id" class="cost-table"> 
    <tbody>
      <tr class="cost-element">
        <th>
          Motherboard :
        </th>
        <td class="cost">
          ${motherboardCost === 0 ? 'Please select a motherboard' : `&#x20B9; ${formatCurrency(motherboardCost)}`}
        </td>
      </tr>
    
      <tr class="cost-element">
        <th>
          Processor :
        </th>
        <td class="cost">
          ${processorCost === 0 ? 'Please select a processor' : `&#x20B9; ${formatCurrency(processorCost)}`}
        </td>
      </tr>
    
      <tr class="cost-element">
        <th>
          Graphics Card :
        </th>
        <td class="cost"> 
          ${graphicsCardCost === 0 ? 'Please select a graphics card' : `&#x20B9; ${formatCurrency(graphicsCardCost)}`}
        </td>
      </tr>
    
      <tr class="cost-element">
        <th>
          Storage : 
        </th>
        <td class="cost">
          ${storageCost === 0 ? 'Please select a storage' : `&#x20B9; ${formatCurrency(storageCost)}`}
        </td>
      </tr>
    
      <tr class="cost-element">
        <th>
          Memory :
        </th>
        <td class="cost">
          ${memoryCost === 0 ? 'Please select a memory' : `&#x20B9; ${formatCurrency(memoryCost)}`}
        </td>
      </tr>
      
      <tr class="cost-element">
        <th> 
          Power Supply :
        </th>
        <td class="cost">
          ${powerSupplyCost === 0 ? 'Please select a power supply' : `&#x20B9; ${formatCurrency(powerSupplyCost)}`}
        </td>
      </tr>
    
      <tr class="cost-element">
        <th>
          Case  :
        </th>
        <td class="cost">
          ${caseCost === 0 ? 'Please select a case' : `&#x20B9; ${formatCurrency(caseCost)}`}
        </td>
      </tr>
    
      <tr class="cost-element">
        <th>
          Cooler  :
        </th>
        <td class="cost">
          ${coolerCost === 0 ? 'Please select a cooler' : `&#x20B9; ${formatCurrency(coolerCost)}`}
        </td>
      </tr>
    
      <tr class="total-cost-bar">
        <th>
          Total :
        </th>
        <td class="cost">
          &#x20B9; ${formatCurrency(totalCost)}
        </td>
      </tr>
    </tbody>
  </table>
  `;

  document.querySelector('.js-cost-table-container').innerHTML = costSummaryHTML;
}

rendCostTable();

function formatCurrency (cost) {
  const costString = cost.toLocaleString("en-IN", {style:"currency", currency: "INR", maximumFractionDigits: 0 });
  return costString.substring(1)
}

// ==================== Overlay ====================

document.querySelectorAll('.js-sidebar-button').forEach ((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.js-image-box').innerHTML = `
    <div class="overlay">
      ${button.innerHTML}
      <button aria-label="close overlay image" class="close-button js-close-button">
        X
      </button>
    </div>
    `;
    document.querySelector('.js-close-button').focus({
      preventScroll: true
    });
    document.querySelector('.js-close-button').addEventListener ('click', () => {
      document.querySelector('.js-image-box').innerHTML = '';
    });
  });
});

// ==================== side bar nav ====================

let viewportObserver = true
let scrollTimerPage = null

document.querySelectorAll('.js-sidebar-button').forEach((button) => {
  button.addEventListener('click', () => {
    let sectionHeader;
    if (button.dataset.target === "motherboard-sub-section") {
      sectionHeader = '.js-motherboard-section';
    } else if (button.dataset.target === "cpu-sub-section") {
      sectionHeader = '.js-cpu-section';
    } else if (button.dataset.target === "gpu-sub-section") {
      sectionHeader = '.js-gpu-section';
    } else if (button.dataset.target === "storage-sub-section") {
      sectionHeader = '.js-storage-section';
    } else if (button.dataset.target === "ram-sub-section") {
      sectionHeader = '.js-ram-section';
    } else if (button.dataset.target === "psu-sub-section") {
      sectionHeader = '.js-psu-section';
    } else if (button.dataset.target === "case-sub-section") {
      sectionHeader = '.js-case-section';
    } else if (button.dataset.target === "cooler-sub-section") {
      sectionHeader = '.js-cooler-section';
    } else {
      return;
    }

    viewportObserver =  false;
    clearTimeout(scrollTimerPage);

    document.querySelector(sectionHeader).scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })

    scrollTimerPage = setTimeout(() => {
      viewportObserver = true;
    }, 700)
  })
})

// ==================== side scroll (mobile) ====================

const mediaQuery = window.matchMedia("(max-width: 575px)");
let activeObserver = null;
let currentTargetId = null;
// let scrollTimerNavBar = null;

function setActiveSidebarButton(targetId) {
  // if (!viewportObserver) return;
  if (!targetId || targetId === currentTargetId) return;
  currentTargetId = targetId;

  const sidebarContainer = document.querySelector('.js-sidebar-container');

  const btns = document.querySelectorAll('.js-sidebar-button');
  let activeBtn = null;

  btns.forEach((btn) => {
    const isMatch = btn.dataset.target === targetId;
    btn.classList.toggle('is-active', isMatch);
    if (isMatch) {
      activeBtn = btn;
    }
  });

  // debounce scroll - intersectionobserver trigger multiple time when section enters viewport (for multiple value of threshold), which triggers scrollIntoview multiple times. Multiple behaviour smooth cancel each other out. behaviour: 'auto' works.

  if (activeBtn) {
    // clearTimeout(scrollTimerNavBar);
    // Wait briefly for fast page scrolling to settle before smooth-scrolling the sidebar
    // console.log(`scrolling to ${activeBtn.dataset.target}`);
    // scrollTimerNavBar = setTimeout(() => {
      sidebarContainer.scrollTo({
        left: activeBtn.offsetLeft-(sidebarContainer.clientWidth/2) + (activeBtn.offsetWidth/2),
        behavior: "smooth"
      })
    // }, 80);
    // scrollTimerNavBar = setTimeout(() => {
    //   activeBtn.scrollIntoView({
    //     behavior: 'smooth',
    //     block: 'nearest',
    //     inline: 'center',
    //   });
    // }, 80);
  }
}

function handleMobileCheck (e) {
  if (activeObserver) {
    activeObserver.disconnect();
    activeObserver = null;
  }

  if (!e.matches) return;

  const sections = document.querySelectorAll('.js-sub-heading');

  // Triggers when a section heading enters the upper half of the viewport
  const observerOption = {
    root: null,
    rootMargin: '-120px 0px -55% 0px',
    threshold: 0
  };

  activeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (viewportObserver) {
          const id = entry.target.getAttribute('id');
          // console.log(id)
          setActiveSidebarButton(id);
        }
      }
    });
  }, observerOption);

  sections.forEach((section) => activeObserver.observe(section));
}

mediaQuery.addEventListener("change", handleMobileCheck)
handleMobileCheck(mediaQuery);