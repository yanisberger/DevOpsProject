document.getElementById('enter-vr').addEventListener('click', startXR);

let gl, xrSession, xrRefSpace;

async function startXR() {
  if (!navigator.xr) return alert("WebXR not supported");

  const supported = await navigator.xr.isSessionSupported('immersive-vr');
  if (!supported) return alert("immersive-vr not supported");

  xrSession = await navigator.xr.requestSession('immersive-vr', {
    requiredFeatures: ['local-floor']
  });

  xrSession.addEventListener('end', () => console.log('Session ended'));

  const canvas = document.createElement('canvas');
  gl = canvas.getContext('webgl2', { xrCompatible: true });

  await xrSession.updateRenderState({
    baseLayer: new XRWebGLLayer(xrSession, gl)
  });

  xrRefSpace = await xrSession.requestReferenceSpace('local-floor');
  xrSession.requestAnimationFrame(onXRFrame);
}

function onXRFrame(time, frame) {
  frame.session.requestAnimationFrame(onXRFrame);

  const pose = frame.getViewerPose(xrRefSpace);
  if (!pose) return;

  const glLayer = frame.session.renderState.baseLayer;
  gl.bindFramebuffer(gl.FRAMEBUFFER, glLayer.framebuffer);
  gl.clearColor(0.1, 0.1, 0.3, 1.0);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
}