function createFeedbackForm() {
  // Create a new form
  var form = FormApp.create('Sales Engineering Summit 2026 - Feedback');
  
  // Set form description
  form.setDescription('Thank you for attending the Sales Engineering Summit 2026 at the Hyatt Regency! Please take a few minutes to share your thoughts so we can improve future events.');
  
  // 1. Overall Rating (Linear Scale)
  form.addScaleItem()
      .setTitle('On a scale of 1 to 5, how would you rate your overall experience at the SE Summit?')
      .setBounds(1, 5)
      .setLabels('Poor', 'Excellent')
      .setRequired(true);
      
  // 2. Favorite Session (Multiple Choice)
  form.addMultipleChoiceItem()
      .setTitle('Which morning or afternoon session did you find the most valuable?')
      .setChoiceValues([
        'SE Summit Kickoff: A practical look at AI',
        'Manager Presentations (App Eng, Sales Eng, Systems Eng, Ops)',
        'Hackathon, AI, and Historian Demos',
        'Ignition 2027.02 Demos & Premier Integrator Presentation',
        'Ignition Infinity with Kevin McClusky',
        'DAWG - IGN Benchmarking Demo',
        'Workspaces & Sales Console Breakouts / Brainstorming'
      ])
      .setRequired(true);
      
  // 3. Evening Events (Grid/Scale)
  var gridItem = form.addGridItem();
  gridItem.setTitle('How would you rate the after-hours and team-building events?')
          .setRows([
            'Tipsy Putt',
            'Dinner with Development (Cafeteria 15L)',
            'IA Summer Event (River Cats Game)'
          ])
          .setColumns(['1 - Did not enjoy', '2', '3 - Neutral', '4', '5 - Loved it!', 'Did not attend']);
          
  // 4. Logistics (Linear Scale)
  form.addScaleItem()
      .setTitle('How satisfied were you with the venue (Hyatt Regency) and provided meals?')
      .setBounds(1, 5)
      .setLabels('Unsatisfied', 'Very Satisfied');
      
  // 5. Retrospective / Improvements (Paragraph)
  form.addParagraphTextItem()
      .setTitle('Thinking back to our Summit Recap & Retrospective, what would you like to see done differently at future summits?')
      .setRequired(true);
      
  // 6. Open Feedback (Paragraph)
  form.addParagraphTextItem()
      .setTitle('What was your single biggest takeaway from the week?');

  Logger.log('Form published URL: ' + form.getPublishedUrl());
  Logger.log('Form edit URL: ' + form.getEditUrl());
}
