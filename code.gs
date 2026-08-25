function doGet(e) {
  // Check if the URL has "?page=dashboard" at the end to render the dashboard
  if (e.parameter.page === 'dashboard') {
    return HtmlService.createTemplateFromFile('Dashboard')
        .evaluate()
        .setTitle('Live Election Dashboard')
        .addMetaTag('viewport', 'width=device-width, initial-scale=1')
        .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }
  
  // Default fallback displays the clean Voting Page
  return HtmlService.createTemplateFromFile('Index')
      .evaluate()
      .setTitle('School Representative Election')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// Fetch candidate data from the specific sheet tab
function getCandidatesData(category) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(category);
  if (!sheet) return [];
  
  var data = sheet.getDataRange().getValues();
  var candidates = [];
  
  for (var i = 1; i < data.length; i++) {
    if(data[i][0]) { 
      candidates.push({
        name: data[i][0],
        photo: data[i][1],
        symbol: data[i][2],
        classGrade: data[i][3], // Reads Column D
        tagline: data[i][4]     // Reads Column E
      });
    }
  }
  return candidates;
}

// Fetch and sort current voting numbers for the Live Dashboard
function getDashboardData() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  return {
    girls: getSortedCategoryData(ss, "Girls"),
    boys: getSortedCategoryData(ss, "Boys")
  };
}

function getSortedCategoryData(ss, sheetName) {
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) return [];
  
  var data = sheet.getDataRange().getValues();
  var list = [];
  
  for (var i = 1; i < data.length; i++) {
    if(data[i][0]) { 
      list.push({
        name: data[i][0],
        photo: data[i][1],
        symbol: data[i][2],
        // FIXED: Changed index from 4 to 5 to pull from Column F (Total Votes)
        votes: parseInt(data[i][5]) || 0 
      });
    }
  }
  
  // Sort from highest votes to lowest votes
  list.sort(function(a, b) {
    return b.votes - a.votes;
  });
  
  return list;
}

// Record the vote in the "Votes" tab
function castVote(category, candidateName) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Votes");
  var displayCategory = category === "Girls" ? "VVCMS Head Girl Representative" : "VVCMS Head Boy Representative";
  sheet.appendRow([new Date(), displayCategory, candidateName]);
  return "Success";
}