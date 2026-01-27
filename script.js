const mindmapData = {
  title: "Kastom Giraun",
  sections: [
    {
      id: "what",
      title: "What is Customary Land?",
      children: [
        {
          id: "def",
          title: "Definition",
          items: [
            "Used and controlled by local people",
            "Managed by local customs/traditions",
            "Different from outside laws",
          ],
        },
        {
          id: "png",
          title: "In Papua New Guinea",
          items: [
            "Most land is customary land",
            "Links earth, sky, sea, clouds",
            "Connects past, present, and future generations",
            "Holds names, stories, knowledge",
            "Basis for cultures and beliefs",
          ],
        },
        {
          id: "own",
          title: "Idea of Land Ownership<br/>(Comparison)",
          items: [
            "PNG: Not owned by anyone (cared for gift)",
            "Other Countries: Item to be bought/sold",
            "Other Countries: Fixed boundaries, owned by one person",
          ],
        },
      ],
    },
    {
      id: "imp",
      title: "Importance of Customary Land<br/>(Why so Important?)",
      children: [
        {
          id: "ess",
          title: "All the Essentials of Life",
          isTextLeaf: true,
          items: [
            "Provides place to live house materials, community support",
            "Food (grow food, hunt, fish)",
            "Clean water",
            "Medicines (plants/herbs)",
            "Provides knowledge (how land was created, environment use)",
          ],
        },
        { title: "A Strong Economy", isLeaf: true },
        { title: "Safety Net", isLeaf: true },
        { title: "Identity and Pride", isLeaf: true },
        { title: "Self-reliance", isLeaf: true },
        { title: "Equality and Sharing", isLeaf: true },
        { title: "Healthy Environment", isLeaf: true },
        { title: "Good Governance", isLeaf: true },
      ],
    },
    {
      id: "threat",
      title: "Threats to Customary Land",
      children: [],
    },
  ],
};

const createElement = (tag, className = "", content = "", attributes = {}) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (content) el.innerHTML = content;
  Object.entries(attributes).forEach(([key, value]) => {
    el.setAttribute(key, value);
  });
  return el;
};

const createVLine = (height = 14) => {
  return createElement("div", `v-line v-${height}`);
};

const createCircle = () => {
  return createElement("div", "circle");
};

const createVLineCircle = (sectionId, isLast = false) => {
  const container = createElement("div", "v-line-circle", "", {
    "data-section-id": sectionId,
    "data-tooltip": "Collapse",
  });
  container.appendChild(createElement("div", "v-top"));
  container.appendChild(createCircle());
  if (!isLast) {
    container.appendChild(createElement("div", "v-bottom"));
  }
  return container;
};

const createCircleRow = (sectionId, isMain = false) => {
  const container = createElement(
    "div",
    `circle-row ${isMain ? "circle-row--main" : ""}`,
    "",
    {
      "data-section-id": sectionId,
      "data-tooltip": "Collapse",
    }
  );
  container.appendChild(createElement("div", "line"));
  container.appendChild(createCircle());
  container.appendChild(createElement("div", "line"));
  return container;
};

const createLineRow = () => {
  const container = createElement("div", "circle-row circle-row--main");
  container.appendChild(createElement("div", "line"));
  container.appendChild(createElement("div", "line"));
  return container;
};

const buildNestedItems = (items, parentId, startIndex = 1) => {
  if (!items || items.length === 0) return null;

  const buildItem = (arrayIndex) => {
    const itemText = items[arrayIndex];
    const displayIndex = arrayIndex + startIndex;
    const itemId = `${parentId}${displayIndex}`;
    const isLast = arrayIndex === items.length - 1;

    const container = createElement(
      "div",
      "collapsible child-col child-col--gap",
      "",
      {
        id: itemId,
      }
    );

    const textLeaf = createElement("div", "text-leaf", itemText, {
      "data-section-id": itemId,
    });
    container.appendChild(textLeaf);

    if (!isLast) {
      const nextDisplayIndex = displayIndex + 1;
      const nextItemId = `${parentId}${nextDisplayIndex}`;
      container.appendChild(createVLineCircle(nextItemId, false));
      const nextContainer = buildItem(arrayIndex + 1);
      if (nextContainer) {
        container.appendChild(nextContainer);
      }
    }

    return container;
  };

  return buildItem(0);
};

const buildChildWithItems = (child, parentId, index, total) => {
  const childCol = createElement("div", "child-col");
  childCol.appendChild(createVLine(14));

  if (child.isTextLeaf) {
    const textLeaf = createElement(
      "div",
      "text-leaf text-leaf--bold",
      child.title,
      {
        "data-section-id": child.id,
      }
    );
    childCol.appendChild(textLeaf);
  } else {
    const pill = createElement("div", "pill", child.title, {
      "data-section-id": child.id,
    });
    childCol.appendChild(pill);
  }

  if (child.items && child.items.length > 0) {
    childCol.appendChild(createVLineCircle(child.id, false));
  }

  if (child.items && child.items.length > 0) {
    const collapsible = createElement(
      "div",
      "collapsible child-col child-col--gap",
      "",
      {
        id: child.id,
      }
    );

    const nestedItems = buildNestedItems(child.items, child.id, 1);
    if (nestedItems) {
      collapsible.appendChild(nestedItems);
    }

    childCol.appendChild(collapsible);
  }

  return childCol;
};

const buildLeafChild = (child, index) => {
  let widthClass = "child-col--sm";
  const titleLength = child.title.length;
  if (titleLength < 15) widthClass = "child-col--xs";
  else if (titleLength > 25) widthClass = "child-col--md";

  const childCol = createElement("div", `child-col ${widthClass}`);
  childCol.appendChild(createVLine(14));
  const textLeaf = createElement(
    "div",
    "text-leaf text-leaf--bold",
    child.title
  );
  childCol.appendChild(textLeaf);
  return childCol;
};

const buildSection = (section) => {
  const sectionEl = createElement("div", "section");
  sectionEl.appendChild(createVLine(18));

  const rootBox = createElement("div", "root-box", section.title, {
    "data-section-id": section.id,
  });
  sectionEl.appendChild(rootBox);

  if (section.children && section.children.length > 0) {
    sectionEl.appendChild(createVLine(18));
    const circleRow = createCircleRow(section.id, false);
    sectionEl.appendChild(circleRow);

    const collapsible = createElement(
      "div",
      "collapsible collapsible--section",
      "",
      {
        id: section.id,
      }
    );

    const childrenClass =
      section.id === "imp"
        ? "children children--imp"
        : section.id === "what"
        ? "children children--what"
        : "children";
    const childrenContainer = createElement("div", childrenClass);

    section.children.forEach((child, index) => {
      if (child.isLeaf) {
        childrenContainer.appendChild(buildLeafChild(child, index));
      } else {
        childrenContainer.appendChild(
          buildChildWithItems(child, section.id, index, section.children.length)
        );
      }
    });

    collapsible.appendChild(childrenContainer);
    sectionEl.appendChild(collapsible);
  }

  return sectionEl;
};

const renderMindmap = () => {
  const mindmap = document.querySelector(".mindmap");
  if (!mindmap) return;

  mindmap.innerHTML = "";

  const mainNode = createElement("div", "main-node", mindmapData.title);
  mindmap.appendChild(mainNode);
  mindmap.appendChild(createVLine(22));

  const branchesContainer = createElement(
    "div",
    "collapsible collapsible--full",
    "",
    {
      id: "branches",
    }
  );

  const branchesWrapper = createElement("div", "branches-wrapper");
  const lineRowMain = createLineRow();
  branchesWrapper.appendChild(lineRowMain);

  const branchesRow = createElement("div", "branches-row");
  mindmapData.sections.forEach((section) => {
    branchesRow.appendChild(buildSection(section));
  });

  branchesWrapper.appendChild(branchesRow);
  branchesContainer.appendChild(branchesWrapper);
  mindmap.appendChild(branchesContainer);
};

const toggleSection = (sectionId, event) => {
  if (event) event.stopPropagation();
  if (!sectionId) return;

  const section = document.getElementById(sectionId);
  if (!section) return;

  const isCollapsed = section.classList.toggle("collapsed");

  const controls = document.querySelectorAll(
    `[data-section-id="${sectionId}"]`
  );
  controls.forEach((control) => {
    if (
      control.classList.contains("v-line-circle") ||
      control.classList.contains("circle-row")
    ) {
      control.classList.toggle("is-collapsed", isCollapsed);
      if (control.hasAttribute("data-tooltip")) {
        control.setAttribute(
          "data-tooltip",
          isCollapsed ? "Expand" : "Collapse"
        );
      }
    }
  });

  const parentSection = section.closest(".section");
  if (parentSection && ["what", "imp", "threat"].includes(sectionId)) {
    parentSection.classList.toggle("section--collapsed", isCollapsed);
  }

  setTimeout(() => {
    equalizeBoxHeights();
  }, 100);
};

const setupEventListeners = () => {
  document.addEventListener("click", (e) => {
    let target = e.target;
    let sectionId = target.getAttribute("data-section-id");

    if (!sectionId) {
      if (
        target.classList.contains("circle") ||
        target.classList.contains("v-top") ||
        target.classList.contains("v-bottom")
      ) {
        const vLineCircle = target.closest(".v-line-circle");
        if (vLineCircle) {
          sectionId = vLineCircle.getAttribute("data-section-id");
        }
      } else if (target.classList.contains("line")) {
        const circleRow = target.closest(".circle-row");
        if (circleRow) {
          sectionId = circleRow.getAttribute("data-section-id");
        }
      } else if (
        target.classList.contains("root-box") ||
        target.classList.contains("pill") ||
        target.classList.contains("text-leaf")
      ) {
        sectionId = target.getAttribute("data-section-id");
      }
    }

    if (!sectionId) {
      let parent = target.parentElement;
      let depth = 0;
      while (parent && !sectionId && depth < 5) {
        sectionId = parent.getAttribute("data-section-id");
        parent = parent.parentElement;
        depth++;
      }
    }

    if (sectionId) {
      toggleSection(sectionId, e);
    }
  });
};

const equalizeBoxHeights = () => {
  const isMobile = window.innerWidth <= 768;
  
  const branchesRow = document.querySelector(".branches-row");
  if (branchesRow) {
    const rootBoxes = branchesRow.querySelectorAll(".root-box");
    if (rootBoxes.length > 0) {
      let maxHeight = 0;
      let maxWidth = 0;
      rootBoxes.forEach((box) => {
        box.style.height = "";
        box.style.width = "";
        maxHeight = Math.max(maxHeight, box.offsetHeight);
        if (isMobile) {
          maxWidth = Math.max(maxWidth, box.offsetWidth);
        }
      });
      rootBoxes.forEach((box) => {
        box.style.height = `${maxHeight}px`;
        if (isMobile && maxWidth > 0) {
          box.style.width = `${maxWidth}px`;
        }
      });
    }
  }

  const childrenContainers = document.querySelectorAll(".children");
  childrenContainers.forEach((container) => {
    const pills = container.querySelectorAll(".pill");
    if (pills.length > 0) {
      let maxPillHeight = 0;
      let maxPillWidth = 0;
      pills.forEach((pill) => {
        pill.style.height = "";
        pill.style.width = "";
        maxPillHeight = Math.max(maxPillHeight, pill.offsetHeight);
        if (isMobile) {
          maxPillWidth = Math.max(maxPillWidth, pill.offsetWidth);
        }
      });
      pills.forEach((pill) => {
        pill.style.height = `${maxPillHeight}px`;
        if (isMobile && maxPillWidth > 0) {
          pill.style.width = `${maxPillWidth}px`;
        }
      });
    }
    
    const textLeafsBold = container.querySelectorAll(".text-leaf--bold");
    if (textLeafsBold.length > 0) {
      let maxTextHeight = 0;
      let maxTextWidth = 0;
      textLeafsBold.forEach((text) => {
        text.style.height = "";
        text.style.width = "";
        maxTextHeight = Math.max(maxTextHeight, text.offsetHeight);
        if (isMobile) {
          maxTextWidth = Math.max(maxTextWidth, text.offsetWidth);
        }
      });
      textLeafsBold.forEach((text) => {
        text.style.height = `${maxTextHeight}px`;
        if (isMobile && maxTextWidth > 0) {
          text.style.width = `${maxTextWidth}px`;
        }
      });
    }
  });
};

document.addEventListener("DOMContentLoaded", () => {
  renderMindmap();
  setupEventListeners();
  setTimeout(() => {
    equalizeBoxHeights();
  }, 0);
});

let resizeTimeout;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    equalizeBoxHeights();
  }, 100);
});
