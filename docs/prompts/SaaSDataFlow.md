 remotion-best-practices帮我生成一个展示SaaS dashboard数据流动的动画。数据从excel/pdf中流出，流入SaaS，SaaS处理后，生成一个精美的dashboard


plan
```
Implement the following plan:                                                                                 
                                                                                                                
  # SaaS Data Flow Animation Plan                                                                               
                                                                                                                
  ## Overview                                                                                                   
  Create a Remotion animation showing data flowing from Excel/PDF documents into a SaaS system, being           
  processed, and outputting a beautiful dashboard.                                                              
                                                                                                                
  ## Video Configuration                                                                                        
  - **Resolution:** 1920x1080 (Full HD)                                                                         
  - **Frame Rate:** 30 fps                                                                                      
  - **Total Duration:** ~18 seconds (540 frames)                                                                
                                                                                                                
  ## Scene Breakdown                                                                                            
                                                                                                                
  | Scene | Duration | Description |                                                                            
  |-------|----------|-------------|                                                                            
  | 1. Opening | 3s (90f) | Title "Data Flow Simplified" with gradient background |                             
  | 2. Documents | 4s (120f) | Excel and PDF icons appear with spring animation |                               
  | 3. Data Flow | 5s (150f) | Particles flow from documents toward center |                                    
  | 4. Processing | 4s (120f) | SaaS orb processes data with pulsing effect |                                   
  | 5. Dashboard | 4s (120f) | Dashboard reveals with animated charts |                                         
                                                                                                                
  *Transitions: 4 x 0.5s fade/slide = 60 frames overlap*                                                        
                                                                                                                
  ## Color Palette                                                                                              
  - **Background:** `#0A0F1C` → `#1A1F3C` (dark blue gradient)                                                  
  - **Primary:** `#00D4FF` (cyan), `#0066FF` (blue)                                                             
  - **Excel:** `#217346` (green)                                                                                
  - **PDF:** `#FF2116` (red)                                                                                    
  - **Text:** `#FFFFFF`, `#A0AEC0`                                                                              
                                                                                                                
  ## File Structure                                                                                             
  ```                                                                                                           
  src/                                                                                                          
  ├── Root.tsx                          # Add new composition                                                   
  ├── compositions/                                                                                             
  │   └── SaaSDataFlow/                                                                                         
  │       ├── index.tsx                 # Main composition                                                      
  │       ├── scenes/                                                                                           
  │       │   ├── OpeningScene.tsx                                                                              
  │       │   ├── DocumentsScene.tsx                                                                            
  │       │   ├── DataFlowScene.tsx                                                                             
  │       │   ├── ProcessingScene.tsx                                                                           
  │       │   └── DashboardScene.tsx                                                                            
  │       └── components/                                                                                       
  │           ├── DocumentIcon.tsx      # Excel/PDF icons                                                       
  │           ├── DataParticle.tsx      # Flowing particles                                                     
  │           ├── ParticleStream.tsx    # Multiple particles                                                    
  │           ├── ProcessingOrb.tsx     # SaaS processing visual                                                
  │           ├── DashboardCard.tsx     # Glass-morphism card                                                   
  │           └── BarChart.tsx          # Animated chart                                                        
  ```                                                                                                           
                                                                                                                
  ## Key Animation Techniques                                                                                   
                                                                                                                
  ### 1. Particle Flow (Bezier Curves)                                                                          
  ```tsx                                                                                                        
  // Quadratic bezier for smooth arc                                                                            
  const t = progress;                                                                                           
  const x = (1-t)*(1-t)*startX + 2*(1-t)*t*controlX + t*t*endX;                                                 
  const y = (1-t)*(1-t)*startY + 2*(1-t)*t*controlY + t*t*endY;                                                 
  ```                                                                                                           
                                                                                                                
  ### 2. Staggered Entrance                                                                                     
  ```tsx                                                                                                        
  spring({ frame, fps, delay: index * 8, config: { damping: 200 } })                                            
  ```                                                                                                           
                                                                                                                
  ### 3. Pulsing Glow                                                                                           
  ```tsx                                                                                                        
  const pulsePhase = (frame % (fps * 2)) / (fps * 2);                                                           
  const scale = interpolate(pulsePhase, [0, 0.5, 1], [1, 1.15, 1]);                                             
  ```                                                                                                           
                                                                                                                
  ## Implementation Steps                                                                                       
                                                                                                                
  1. **Create folder structure**                                                                                
     - `src/compositions/SaaSDataFlow/`                                                                         
     - Scenes and components subfolders                                                                         
                                                                                                                
  2. **Build base components**                                                                                  
     - `DocumentIcon.tsx` - Animated Excel/PDF icons with glow                                                  
     - `DataParticle.tsx` - Single particle following bezier path                                               
     - `ParticleStream.tsx` - Multiple staggered particles                                                      
                                                                                                                
  3. **Implement scenes**                                                                                       
     - `OpeningScene.tsx` - Title with spring scale animation                                                   
     - `DocumentsScene.tsx` - Documents enter from sides                                                        
     - `DataFlowScene.tsx` - Particles converge to center                                                       
     - `ProcessingScene.tsx` - Pulsing orb effect                                                               
     - `DashboardScene.tsx` - Charts with staggered bar animation                                               
                                                                                                                
  4. **Main composition**                                                                                       
     - `index.tsx` - TransitionSeries with fade/slide transitions                                               
                                                                                                                
  5. **Register in Root.tsx**                                                                                   
     - Add SaaSDataFlow composition (540 frames, 30fps, 1920x1080)                                              
                                                                                                                
  ## Files to Modify                                                                                            
  - `/Volumes/Crucial/projects/playground/my-video/src/Root.tsx` - Register composition                         
                                                                                                                
  ## Files to Create                                                                                            
  - `/Volumes/Crucial/projects/playground/my-video/src/compositions/SaaSDataFlow/index.tsx`                     
  - `/Volumes/Crucial/projects/playground/my-video/src/compositions/SaaSDataFlow/scenes/OpeningScene.tsx`       
  - `/Volumes/Crucial/projects/playground/my-video/src/compositions/SaaSDataFlow/scenes/DocumentsScene.tsx`     
  - `/Volumes/Crucial/projects/playground/my-video/src/compositions/SaaSDataFlow/scenes/DataFlowScene.tsx`      
  - `/Volumes/Crucial/projects/playground/my-video/src/compositions/SaaSDataFlow/scenes/ProcessingScene.tsx`    
  - `/Volumes/Crucial/projects/playground/my-video/src/compositions/SaaSDataFlow/scenes/DashboardScene.tsx`     
  - `/Volumes/Crucial/projects/playground/my-video/src/compositions/SaaSDataFlow/components/DocumentIcon.tsx`   
  - `/Volumes/Crucial/projects/playground/my-video/src/compositions/SaaSDataFlow/components/DataParticle.tsx`   
  -                                                                                                             
  `/Volumes/Crucial/projects/playground/my-video/src/compositions/SaaSDataFlow/components/ParticleStream.tsx`   
  - `/Volumes/Crucial/projects/playground/my-video/src/compositions/SaaSDataFlow/components/ProcessingOrb.tsx`  
  - `/Volumes/Crucial/projects/playground/my-video/src/compositions/SaaSDataFlow/components/DashboardCard.tsx`  
  - `/Volumes/Crucial/projects/playground/my-video/src/compositions/SaaSDataFlow/components/BarChart.tsx`       
                                                                                                                
  ## Verification                                                                                               
  1. Run `npm run dev` to start Remotion Studio                                                                 
  2. Select "SaaSDataFlow" composition from sidebar                                                             
  3. Verify each scene transitions smoothly                                                                     
  4. Check particle animations follow correct paths                                                             
  5. Confirm dashboard charts animate with spring physics                                                       
  6. Test full playback for timing and visual quality                                                           
                                                                                                                
                                                                                                                
  If you need specific details from before exiting plan mode (like exact code snippets, error messages, or      
  content you generated), read the full transcript at: /Users/y4h2/.claude/projects/-Volumes-Crucial-projects-  
  playground-my-video/d64e9249-3e6c-49fa-a1c2-ea8e24718c9c.jsonl  
```