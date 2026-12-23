const CHANNELS=[
 {name:'HISTORY',src:'media/tv/1.mp4'},{name:'CLINICS',src:'media/tv/2.mp4'},{name:'PANELUXE',src:'media/tv/3.mp4'},{name:'PULSE',src:'media/tv/4.mp4'}];
const CLIENTS=[
 {tab:'Praja Dental Clinic',name:'Praja Dental Clinic',color:'#ffd84a',ink:'#141210',text:'Dr Dileep tells stories far beyond dentistry. We cut heritage films in Penukonda with 3D Telugu titles and illustrated history scenes, plus personal talks with kinetic captions.',films:[
  {id:'dileep-gagan',title:'Gagan Mahal',note:'Heritage reel, Penukonda'},{id:'dileep-thimmarusu',title:'Thimmarusu Jail',note:'Heritage reel, Penukonda'},{id:'dileep-third',title:'Dental stories',note:'Talk with kinetic captions'}]},
 {tab:'Deepak Dental Hospital',name:'Deepak Children & Dental Hospital',color:'#58c08a',ink:'#141210',text:'Dr Divya explains dental problems in Telugu. We turn each point into a clean 3D object or one big word, so patients can follow with the sound off.',films:[
  {id:'divya-2-tooth',title:'Knocked-out tooth',note:'3D explainer'},{id:'divya-3-fear',title:'Fear of the dentist',note:'3D explainer'},{id:'divya-6-why',title:'Why dentistry',note:'Personal story'},{id:'divya-4-ulcer',title:'The ulcer that stayed',note:'Case story, 4:3',wide:1},{id:'divya-5-deepak',title:'Your health matters',note:'Explainer, 4:3',wide:1}]},
 {tab:'Orion Dental Care',name:'Orion Dental Care',color:'#ffa9c6',ink:'#141210',text:'A first introduction to the clinic, with motion graphics that make each treatment easy to picture.',films:[{id:'orion-1',title:'Meet Orion',note:'Clinic introduction'}]},
 {tab:'Paneluxe',name:'Paneluxe',color:'#2f5bea',ink:'#ffffff',text:'A series of vertical ads for a cabinet brand in the US. Presenter footage, product shots and AI-generated scenes cut into one look.',films:[
  {id:'panel-ac',title:'Garage storage',note:'Product ad'},{id:'panel-k',title:'Built for family life',note:'Product ad'},{id:'panel-o',title:'Doors built to last',note:'Product ad'},{id:'panel-w',title:'The fire test',note:'Product ad'},{id:'panel-d',title:'Drawers six feet wide',note:'Product ad'},{id:'panel-e',title:'A tenth of the weight',note:'Product ad'}]},
 {tab:'Pulse of Anantapur',name:'Pulse of Anantapur',color:'#c9f03a',ink:'#141210',text:'City stories for a local page: festivals, farming, business and how the district got its shape.',films:[
  {id:'pulse-fruit',title:'The fruit bowl',note:'City story'},{id:'pulse-vinayaka',title:'Vinayaka Chavithi',note:'Festival film'},{id:'pulse-pot1',title:'Mana Ananthapuram Kathalu, episode 1',note:'History series'},{id:'pulse-poa2',title:'Mana Ananthapuram Kathalu, episode 2',note:'History series'},{id:'pulse-krishna',title:'Krishna Mayam',note:'Festival film'},{id:'pulse-promo',title:'Meet the mascot',note:'Page promo with an AI character'},{id:'pulse-suv',title:'Why so many SUVs?',note:'City story'}]},
 {tab:'The Anantapur',name:'The Anantapur',color:'#e8432a',ink:'#ffffff',text:'Local history as cinema. AI-made scenes are split into layers and filmed with a moving camera.',films:[
  {id:'atp-sidda',title:'Sidda Ramamma',note:'Layered 2.5D history'},{id:'atp-2',title:'The first hospital',note:'City history'},{id:'atp-3b',title:'From dry land to orchards',note:'Farming story'},{id:'atp-final',title:'The city in 1905',note:'Local history'}]}];
const SERVICES=[
 {name:'Reels',text:'Talks, stories and city films cut for a phone.',clip:'dileep-third',color:'#ffd84a',ink:'#141210',tilt:-5},
 {name:'Motion graphics',text:'3D objects, titles and captions that carry the point.',clip:'divya-2-tooth',color:'#58c08a',ink:'#141210',tilt:3},
 {name:'Social media',text:'We write the stories, plan the posts and put them up.',clip:'pulse-vinayaka',color:'#f4efe6',ink:'#141210',tilt:-3},
 {name:'AI scenes',text:'History and ideas you could never film.',clip:'atp-sidda',color:'#ffa9c6',ink:'#141210',tilt:4},
 {name:'Ads',text:'Product videos for brands, here and abroad.',clip:'panel-ac',color:'#2f5bea',ink:'#ffffff',tilt:-4}];
const STEPS=[
 {name:'Story',text:'Find what is worth saying, then write it.',at:0,len:34,color:'#ff6200',ink:'#141210'},
 {name:'Rough cut',text:'Keep the story, lose the rest.',at:14,len:34,color:'#f4efe6',ink:'#141210'},
 {name:'Colour',text:'One look from first shot to last.',at:28,len:34,color:'#ffd84a',ink:'#141210'},
 {name:'Graphics',text:'Titles and objects on the right word.',at:42,len:34,color:'#ffa9c6',ink:'#141210'},
 {name:'Sound',text:'Voice, music and effects together.',at:55,len:33,color:'#2f5bea',ink:'#ffffff'},
 {name:'Post',text:'Published, with the client kept in the loop.',at:66,len:34,color:'#58c08a',ink:'#141210'}];
