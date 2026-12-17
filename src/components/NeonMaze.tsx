import React from 'react';

type Point = { x: number; z: number };

const MAP = [
  '#########',
  '#S..#...#',
  '#.#.#.#.#',
  '#.#...#.#',
  '#.#####.#',
  '#.......#',
  '###.###.#',
  '#......E#',
  '#########',
];

const DIRECTIONS: Record<string, Point> = {
  ArrowUp: { x: 0, z: -1 }, w: { x: 0, z: -1 }, W: { x: 0, z: -1 },
  ArrowDown: { x: 0, z: 1 }, s: { x: 0, z: 1 }, S: { x: 0, z: 1 },
  ArrowLeft: { x: -1, z: 0 }, a: { x: -1, z: 0 }, A: { x: -1, z: 0 },
  ArrowRight: { x: 1, z: 0 }, d: { x: 1, z: 0 }, D: { x: 1, z: 0 },
};

const start = (): Point => ({ x: 1, z: 1 });

export const NeonMaze: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [player, setPlayer] = React.useState<Point>(start);
  const [moves, setMoves] = React.useState(0);
  const [won, setWon] = React.useState(false);
  const wonRef = React.useRef(false);
  const playerRef = React.useRef<Point>(start());
  const [message, setMessage] = React.useState('Find the glowing exit.');

  const move = React.useCallback((direction: Point) => {
    if (wonRef.current) return;
    const current = playerRef.current;
    const next = { x: current.x + direction.x, z: current.z + direction.z };
    if (MAP[next.z]?.[next.x] === '#') {
      setMessage('Wall detected. Find another route.');
      return;
    }
    playerRef.current = next;
    setPlayer(next);
    setMoves((count) => count + 1);
    if (MAP[next.z]?.[next.x] === 'E') {
      wonRef.current = true;
      setWon(true);
      setMessage('Exit reached. Nice work!');
    } else {
      setMessage('Find the glowing exit.');
    }
  }, []);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onExit();
      const direction = DIRECTIONS[event.key];
      if (direction) {
        event.preventDefault();
        move(direction);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [move, onExit]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext('webgl', { antialias: true, alpha: false });
    if (!canvas || !gl) {
      setMessage('WebGL is unavailable in this browser.');
      return;
    }

    const vertex = `attribute vec3 position; uniform mat4 projection; uniform mat4 view; uniform mat4 model; void main(){gl_Position=projection*view*model*vec4(position,1.0);}`;
    const fragment = `precision mediump float; uniform vec3 color; void main(){gl_FragColor=vec4(color,1.0);}`;
    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) || 'Shader compilation failed');
      return shader;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('WebGL program failed to link');
    gl.useProgram(program);

    const vertices = new Float32Array([
      -.5,-.5,-.5, .5,-.5,-.5, .5,.5,-.5, -.5,.5,-.5,
      -.5,-.5,.5, .5,-.5,.5, .5,.5,.5, -.5,.5,.5,
    ]);
    const indices = new Uint16Array([
      0,1,2,0,2,3, 4,6,5,4,7,6, 0,4,5,0,5,1,
      3,2,6,3,6,7, 1,5,6,1,6,2, 0,3,7,0,7,4,
    ]);
    const buffer = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
    const indexBuffer = gl.createBuffer()!;
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 0, 0);
    const projectionLocation = gl.getUniformLocation(program, 'projection');
    const viewLocation = gl.getUniformLocation(program, 'view');
    const modelLocation = gl.getUniformLocation(program, 'model');
    const colorLocation = gl.getUniformLocation(program, 'color');

    const identity = (): number[] => [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1];
    const multiply = (a: number[], b: number[]) => {
      const out = new Array(16).fill(0);
      for (let column = 0; column < 4; column++) for (let row = 0; row < 4; row++)
        for (let k = 0; k < 4; k++) out[column * 4 + row] += a[k * 4 + row] * b[column * 4 + k];
      return out;
    };
    const perspective = (fov: number, aspect: number, near: number, far: number) => {
      const f = 1 / Math.tan(fov / 2), range = 1 / (near - far);
      return [f / aspect,0,0,0, 0,f,0,0, 0,0,(far + near) * range,-1, 0,0,2 * far * near * range,0];
    };
    const lookAt = (eye: number[], target: number[]) => {
      const normalize = (v: number[]) => { const length = Math.hypot(...v) || 1; return v.map((x) => x / length); };
      const cross = (a: number[], b: number[]) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
      const subtract = (a: number[], b: number[]) => a.map((x, i) => x - b[i]);
      const z = normalize(subtract(eye, target)), x = normalize(cross([0,1,0], z)), y = cross(z, x);
      return [x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0, -(x[0]*eye[0]+x[1]*eye[1]+x[2]*eye[2]), -(y[0]*eye[0]+y[1]*eye[1]+y[2]*eye[2]), -(z[0]*eye[0]+z[1]*eye[1]+z[2]*eye[2]),1];
    };

    let frame = 0;
    let width = 0;
    let height = 0;
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.7);
      const nextWidth = Math.max(1, Math.floor(canvas.clientWidth * ratio));
      const nextHeight = Math.max(1, Math.floor(canvas.clientHeight * ratio));
      if (width !== nextWidth || height !== nextHeight) {
        width = canvas.width = nextWidth;
        height = canvas.height = nextHeight;
        gl.viewport(0, 0, width, height);
      }
    };
    const draw = (time: number) => {
      resize();
      gl.enable(gl.DEPTH_TEST);
      gl.clearColor(0.025, 0.035, 0.08, 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(projectionLocation, false, new Float32Array(perspective(Math.PI / 3.3, width / height, .1, 100)));
      gl.uniformMatrix4fv(viewLocation, false, new Float32Array(lookAt([9, 11, 13], [4.5, 0, 4.5])));
      const drawCube = (x: number, y: number, z: number, sx: number, sy: number, sz: number, color: number[]) => {
        const model = identity();
        model[0] = sx; model[5] = sy; model[10] = sz; model[12] = x; model[13] = y; model[14] = z;
        gl.uniformMatrix4fv(modelLocation, false, new Float32Array(model));
        gl.uniform3fv(colorLocation, new Float32Array(color));
        gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
      };
      for (let z = 0; z < MAP.length; z++) for (let x = 0; x < MAP[z].length; x++) {
        drawCube(x, -.58, z, .96, .12, .96, [0.08, 0.1, 0.2]);
        const tile = MAP[z][x];
        if (tile === '#') drawCube(x, .05, z, .94, 1.15, .94, [.08, .25, .32]);
        else if (tile === 'E') drawCube(x, -.03 + Math.sin(time / 380) * .1, z, .54, .54, .54, [.18, .95, .68]);
      }
      drawCube(player.x, -.03, player.z, .44, .44, .44, [.55, .46, 1]);
      frame = window.requestAnimationFrame(draw);
    };
    frame = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(frame);
  }, [player]);

  const reset = () => {
    const initial = start();
    playerRef.current = initial;
    setPlayer(initial);
    setMoves(0);
    setWon(false);
    wonRef.current = false;
    setMessage('Find the glowing exit.');
  };

  return (
    <section className="maze-game" aria-label="Neon maze 3D game">
      <header className="maze-header">
        <div><p className="maze-eyebrow">SIDE QUEST / 001</p><h2>Neon Maze</h2><p className="maze-description">Navigate the 3D grid. Reach the mint exit.</p></div>
        <button className="maze-exit" onClick={onExit} type="button">Exit game <span>ESC</span></button>
      </header>
      <div className="maze-stage"><canvas ref={canvasRef} aria-label="Three dimensional maze. Use arrow keys or WASD to move." /></div>
      <div className="maze-hud"><span className={won ? 'maze-status maze-won' : 'maze-status'}><i />{message}</span><span className="maze-moves">MOVES <b>{moves}</b></span></div>
      <div className="maze-footer">
        <div className="maze-keys"><span>MOVE</span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><small>or arrow keys</small></div>
        <div className="maze-controls" aria-label="Touch controls">
          <button onClick={() => move({ x: 0, z: -1 })} aria-label="Move up">↑</button>
          <button onClick={() => move({ x: -1, z: 0 })} aria-label="Move left">←</button>
          <button onClick={() => move({ x: 0, z: 1 })} aria-label="Move down">↓</button>
          <button onClick={() => move({ x: 1, z: 0 })} aria-label="Move right">→</button>
        </div>
        <button className="maze-reset" type="button" onClick={reset}>↻ Restart</button>
      </div>
    </section>
  );
};

export default NeonMaze;
