/* All the things you may need to edit live in this file. */
window.SITE_CONFIG={
  /* Supabase (guestbook, recipes, books, album) */
  supabaseUrl:'PASTE_PROJECT_URL_HERE',
  supabaseKey:'PASTE_ANON_PUBLIC_KEY_HERE',

  /* YouTube Data API key (portfolio). See README for how to get one. */
  youtubeKey:'AIzaSyBRYSI8xVeMEZSjLkSkO4dffH6f8D-6n78',

  /* Portfolio categories. Every video in the playlist becomes one card, in playlist order. */
  categories:[
    {name:'M/V',          playlist:'PLDtxTmRdjSqE'},
    {name:'AND SO......', playlist:'PLFUI8W2EJdSQ'}
  ],

  /* Your role per video. Two ways (this list wins if both exist):
     1) In the YouTube video description, add a line like:  ROLE: Director, Editor
     2) Or list it here by video ID (the part after v= in the video link): */
  roles:{
    // 'VIDEO_ID':'Director, Editor',
  }
};
