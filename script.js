function verifyUser() {
  const check = document.getElementById("verifyCheck");
  const msg = document.getElementById("msg");

  if (check.checked) {
    msg.textContent = "Verified!";
    setTimeout(() => {
      window.location.href = "welcome.html";
    }, 700);
  } else {
    msg.textContent = "Please verify first";
  }
}

function goDashboard() {
  window.location.href = "dashboard.html";
}

function showMainTab(tabName) {
  // Hide all main tab contents
  const mainContents = document.querySelectorAll('.main-tab-content');
  mainContents.forEach(content => content.classList.remove('active'));
  
  // Remove active class from all main tab buttons
  const mainButtons = document.querySelectorAll('.main-tab-btn');
  mainButtons.forEach(btn => btn.classList.remove('active'));
  
  // Show selected main tab
  const selectedTab = document.getElementById(tabName);
  if (selectedTab) {
    selectedTab.classList.add('active');
  }
  
  // Set active button
  event.target.classList.add('active');
  
  // Reset sub-tabs to first one
  const subTabs = selectedTab.querySelectorAll('.sub-tab-btn');
  const subContents = selectedTab.querySelectorAll('.sub-tab-content');
  if (subTabs.length > 0) {
    subContents.forEach(content => content.classList.remove('active'));
    subTabs.forEach(btn => btn.classList.remove('active'));
    subTabs[0].classList.add('active');
    subContents[0].classList.add('active');
  }
}

function showSubTab(mainTab, subTabName) {
  // Get parent main tab
  const mainTabContent = document.getElementById(mainTab);
  
  // Hide all sub-tabs within this main tab
  const subContents = mainTabContent.querySelectorAll('.sub-tab-content');
  subContents.forEach(content => content.classList.remove('active'));
  
  // Remove active class from all sub-tab buttons
  const subButtons = mainTabContent.querySelectorAll('.sub-tab-btn');
  subButtons.forEach(btn => btn.classList.remove('active'));
  
  // Show selected sub-tab
  const selectedSubTab = document.getElementById(mainTab + '-' + subTabName);
  if (selectedSubTab) {
    selectedSubTab.classList.add('active');
  }
  
  // Set active button
  event.target.classList.add('active');
}
