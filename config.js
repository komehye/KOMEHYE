/* All the things you may need to edit live in this file. */
window.SITE_CONFIG={
  /* Supabase (guestbook, recipes, books, album) */
  supabaseUrl:'https://kcokfodkigzlwwisfmrr.supabase.co',
  supabaseKey:'sb_publishable_dh9cNiaf2inIn3IO2jswfw_d6vpLY5s',

  /* YouTube Data API key (portfolio). See README for how to get one. */
  youtubeKey:'AIzaSyBRYSI8xVeMEZSjLkSkO4dffH6f8D-6n78',

  /* Portfolio categories. Every video in the playlist becomes one card, in playlist order. */
  categories:[
    {name:'M/V',          playlist:'PLDtxTmRdjSqE'},
    {name:'AND SO......', playlist:'PLFUI8W2EJdSQ'}
  ],

  /* Roles matched by video title (no need to touch YouTube). Each line: a title pattern -> your role. */
  roleRules:[
    {re:/BIG VOID/i,                role:'Art Crew, Actor'},
    {re:/Size X/i,                  role:'Puppets teer'},
    {re:/\bNOW\b/i,                 role:'Assistant Director'},
    {re:/네모의\s*꿈/,               role:'Postproduction AD, Art Crew, Puppets teer, Background Image Art'},
    {re:/종말의\s*사과나무/,          role:'Edit & Color'},
    {re:/Azikazin|Mouse Potato/i,   role:'Space & Event Planner'},
    {re:/Spirit Chaebol/i,          role:'Art Crew'},
    {re:/\bLOST\b/i,                role:'Assistant Director'}
  ],

  /* Your role per video. Two ways (this list wins if both exist):
     1) In the YouTube video description, add a line like:  ROLE: Director, Editor
     2) Or list it here by video ID (the part after v= in the video link): */
  roles:{
    // 'VIDEO_ID':'Director, Editor',
  }
};
