# 🔨 Golpea al Topo (Whack-a-Mole)

¡Un clásico juego arcade donde debes ser rápido y certero para golpear a los topos que aparecen aleatoriamente!

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Web Audio API](https://img.shields.io/badge/Web%20Audio%20API-FF6B6B?style=for-the-badge&logo=html5&logoColor=white)

## 🎯 Descripción

Un emocionante juego web inspirado en el clásico "Whack-a-Mole" de las ferias. Los topos aparecen aleatoriamente desde diferentes agujeros y tienes que ser rápido para golpearlos antes de que desaparezcan. ¡Consigue la mayor puntuación posible en 20 segundos!

### ✨ Características principales

- 🕐 **Duración**: 20 segundos de pura adrenalina
- 🎯 **Aparición aleatoria**: Los topos aparecen en posiciones impredecibles
- 🎵 **Efectos de sonido**: Audio inmersivo con música de fondo y efectos
- 📊 **Sistema de puntuación**: Cuenta tus golpes exitosos en tiempo real
- 🎨 **Feedback visual**: Efectos visuales al golpear con texto "Whack!"
- 🔄 **Reinicio rápido**: Juega una y otra vez para superar tu récord

## 🎮 Cómo jugar

1. **Presiona "Iniciar Juego"** para comenzar
2. **Observa atentamente** los agujeros en la pantalla
3. **Haz clic rápidamente** sobre los topos que aparezcan
4. **Acumula puntos** por cada topo que golpees exitosamente
5. **Compite contra el tiempo** - solo tienes 20 segundos
6. **¡Supera tu récord!** usando el botón reiniciar

## 🚀 Mecánicas del juego

### ⏱️ Sistema de tiempo
- **Duración total**: 20 segundos por partida
- **Cuenta regresiva**: Visible en pantalla en tiempo real
- **Finalización automática**: El juego termina cuando llega a 0

### 🐹 Comportamiento de los topos
- **Aparición**: Cada 600 milisegundos aparece un topo aleatorio
- **Duración**: Cada topo permanece visible por 1 segundo
- **Posición**: Completamente aleatoria entre todos los agujeros disponibles

### 🎵 Audio y efectos
- **Música de fondo**: Se reproduce durante toda la partida
- **Sonido de golpe**: Efecto sonoro al impactar un topo
- **Volumen optimizado**: Configurado para una experiencia agradable

## 🛠️ Tecnologías utilizadas

- **JavaScript ES6+**: Lógica principal del juego y manejo de eventos
- **HTML5**: Estructura semántica del juego
- **CSS3**: Estilos, animaciones y efectos visuales
- **Web Audio API**: Manejo de sonidos y música
- **DOM Manipulation**: Interacción dinámica con elementos

## 📁 Estructura del proyecto

```
📦 golpea-el-topo/
├── 📄 index.html              # Archivo principal HTML
├── 📄 script.js               # Lógica del juego
├── 📄 styles.css              # Estilos y animaciones
├── 📁 sound/                  # Directorio de archivos de audio
│   ├── 🔊 whack.mp3          # Sonido de golpe
│   └── 🎵 music.mp3          # Música de fondo
├── 📁 images/                 # Recursos visuales (opcional)
│   ├── 🐹 mole.png           # Imagen del topo
│   └── 🕳️ hole.png           # Imagen del agujero
└── 📄 README.md               # Este archivo
```

## 🔧 Instalación y uso

1. **Clona** este repositorio:
   ```bash
   git clone https://github.com/Juanmd14/golpea-el-topo.git
   ```

2. **Navega** al directorio del proyecto:
   ```bash
   cd golpea-el-topo
   ```

3. **Asegúrate** de tener los archivos de audio en la carpeta `/sound/`:
   - `whack.mp3` - Sonido de golpe
   - `music.mp3` - Música de fondo

4. **Abre** `index.html` en tu navegador web

5. **¡Empieza a jugar!** 🎉

## 🎨 Personalización

Puedes personalizar fácilmente varios aspectos del juego:

### ⚙️ Variables de juego
```javascript
// Cambiar duración del juego (en segundos)
let tiempo = 30; // En lugar de 20

// Modificar frecuencia de aparición de topos (en milisegundos)
aparicionTopos = setInterval(mostrarTopo, 800); // En lugar de 600

// Ajustar tiempo que el topo permanece visible
setTimeout(() => {
    topo.classList.remove("mole-appear")
}, 1500); // En lugar de 1000
```

### 🎵 Configuración de audio
```javascript
// Cambiar volumen de música de fondo
musicaFondo.volume = 0.5; // En lugar de 0.3

// Deshabilitar repetición de música
musicaFondo.loop = false;
```

### 🎯 Dificultad del juego
- **Fácil**: Aumentar tiempo de aparición y duración de topos
- **Difícil**: Reducir tiempo de aparición y duración de topos
- **Extremo**: Agregar múltiples topos simultáneos

## 🐛 Solución de problemas

### Los sonidos no se reproducen
- Verifica que los archivos de audio estén en la carpeta `/sound/`
- Asegúrate de que el navegador permita reproducción automática
- Revisa la consola del navegador para errores de carga

### El juego no responde a los clics
- Verifica que los elementos tengan la clase `mole-clicked`
- Asegúrate de que el CSS esté cargando correctamente
- Revisa que no haya errores en la consola JavaScript

### Problemas de rendimiento
- Reduce la frecuencia de aparición de topos
- Optimiza las imágenes si son muy grandes
- Verifica que no haya memory leaks en los timers

## 🎯 Características técnicas

### 🔄 Gestión de intervalos
- **Temporizador principal**: Cuenta regresiva del tiempo
- **Aparición de topos**: Control de frecuencia de spawn
- **Limpieza automática**: Los intervalos se limpian al terminar

### 🎪 Efectos visuales
- **Animaciones CSS**: Transiciones suaves para aparición/desaparición
- **Feedback inmediato**: Texto "Whack!" al golpear
- **Estados visuales**: Diferentes estilos según el estado del juego

### 🎮 Gestión de eventos
- **Event delegation**: Manejo eficiente de clicks en múltiples elementos
- **Event bubbling**: Aprovechamiento de la propagación de eventos
- **Cleanup**: Limpieza adecuada de listeners al reiniciar

## 🏆 Posibles mejoras

### 🌟 Funcionalidades adicionales
- [ ] Sistema de niveles con dificultad progresiva
- [ ] Tabla de puntuaciones máximas (high scores)
- [ ] Diferentes tipos de topos (bonus, malus)
- [ ] Power-ups y efectos especiales
- [ ] Modo multijugador
- [ ] Themes y skins personalizables

### 🎨 Mejoras visuales
- [ ] Partículas al golpear topos
- [ ] Animaciones más fluidas
- [ ] Responsive design para móviles
- [ ] Modo oscuro/claro
- [ ] Efectos de pantalla completa

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Para contribuir:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### 📋 Áreas de contribución
- 🐛 Corrección de bugs
- ✨ Nuevas características
- 🎨 Mejoras visuales
- 📱 Responsive design
- 🎵 Nuevos sonidos y música
- 📚 Documentación

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**[Tu Nombre]** - *Desarrollador Principal*

- GitHub: [@Juanmd14](https://github.com/Juanmd14)
- LinkedIn: [Juan Manuel García](https://www.linkedin.com/in/juangarcia14/)


## 🙏 Agradecimientos

- 🎮 Inspirado en el clásico juego arcade "Whack-a-Mole"
- 🎵 [Freesound.org](https://freesound.org) por recursos de audio
- 👥 La comunidad de desarrolladores de juegos web
- 🎨 Diseñadores que comparten assets gratuitos

## 📊 Estadísticas del proyecto

- ⭐ **Dificultad**: Principiante/Intermedio
- 🕐 **Tiempo de desarrollo**: 2-4 horas
- 📦 **Tamaño**: ~50KB (sin assets de audio)
- 🌐 **Compatibilidad**: Todos los navegadores modernos

---

⭐ ¡No olvides dar una estrella al proyecto si te divirtió!

🔨 **¿Tienes reflejos de gato?** ¡Demuéstralo golpeando topos!