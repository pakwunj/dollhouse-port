# 3D Studio portfolio (React Three Fiber)

Minimal editorial portfolio with an orbitable isometric studio diorama.

- Content: edit `../src/portfolioData.js` (shared with the theatre version).
- Layout strings (menu labels, brand, social links, hint): top of `src/App.jsx` (`LAYOUT`).
- 3D room: `src/three/Room.jsx`; furniture per category: `src/three/zones.jsx`; doll: `src/three/Doll3D.jsx`;
  zone positions / camera focus / pin heights: `ZONES` at the top of `src/three/Scene.jsx`.
- Wall pictures & screens use your images, e.g. `<Pic src="media/img/cov-yupp.jpg" />` — swap the file name.

```
cd studio3d && npm i && npm run dev     # develop
npm run build                            # → studio3d/dist (static, base "./")
```
