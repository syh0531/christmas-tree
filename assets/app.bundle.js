import * as _0xdba1e2 from "three";
import * as _0xde08e9 from "three";
import { OrbitControls as _0x5df03b } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment as _0x1465af } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer as _0x117bbf } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass as _0x22c4d1 } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass as _0x4c68cd } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass as _0x496dce } from "three/addons/postprocessing/OutputPass.js";
var Be = ["tree", "cloud", "ring", "heart"];
var Ge = _0x563b92 => Math.max(1, _0x563b92 / 1.5);
function ot(_0x5721b6 = 2026) {
  return () => {
    _0x5721b6 |= 0;
    _0x5721b6 = _0x5721b6 + 1831565813 | 0;
    let _0xc5693a = Math.imul(_0x5721b6 ^ _0x5721b6 >>> 15, _0x5721b6 | 1);
    _0xc5693a = _0xc5693a + Math.imul(_0xc5693a ^ _0xc5693a >>> 7, _0xc5693a | 61) ^ _0xc5693a;
    return ((_0xc5693a ^ _0xc5693a >>> 14) >>> 0) / 4294967296;
  };
}
function ne({
  color: _0x482dbf,
  ribbon: _0xe40408,
  accent: _0x4152a2
}, _0x4c82b5 = "balanced") {
  if (_0x482dbf === "gold" && !_0xe40408) {
    let _0x37b0a9 = _0x4c82b5 === "lush" ? 0.8 : _0x4c82b5 === "balanced" ? 0.56 : 0;
    if (_0x4152a2 < _0x37b0a9) {
      if (_0x4152a2 < _0x37b0a9 * 0.68) {
        return "green";
      } else {
        return "jade";
      }
    }
    if (_0x4152a2 < _0x37b0a9 + (1 - _0x37b0a9) * 0.3) {
      return "champagne";
    }
  }
  if (_0x482dbf === "green") {
    if (_0x4152a2 < (_0x4c82b5 === "lush" ? 0.08 : _0x4c82b5 === "balanced" ? 0.14 : 0.22)) {
      return "ice";
    }
    if (_0x4152a2 < 0.55) {
      return "jade";
    }
  }
  if (_0x482dbf === "red" && _0x4152a2 < 0.4) {
    return "rose";
  } else {
    return _0x482dbf;
  }
}
function De(_0x589c6c = 5200) {
  let _0x5f16a2 = ot();
  let _0x4561e8 = [];
  let _0xd979f9 = ot(1219);
  for (let _0x21198d = 0; _0x21198d < _0x589c6c; _0x21198d++) {
    let _0x692fb9 = _0x5f16a2();
    let _0x44d1a6 = _0x5f16a2() * Math.PI * 2;
    let _0x225328 = Math.min(4, Math.floor(_0x692fb9 * 5));
    let _0x544482 = _0x692fb9 * 6.8 - 3.2;
    let _0x46b1aa = (1 - _0x692fb9) * 2.75 * (0.62 + (1 - (_0x692fb9 * 5 - _0x225328)) * 0.38);
    let _0x48f625 = _0x21198d % 5 === 0;
    let _0x40aaa0 = _0x48f625 ? _0x692fb9 * Math.PI * 2 * 6 : _0x44d1a6;
    let _0x4e856e = _0x46b1aa * (_0x48f625 ? 1.05 : Math.sqrt(_0x5f16a2()));
    let _0x10b0bd = [Math.cos(_0x40aaa0) * _0x4e856e, _0x544482, Math.sin(_0x40aaa0) * _0x4e856e];
    let _0xb9a7d3 = _0x48f625 ? "gold" : _0x5f16a2() < 0.10 ? "red" : _0x5f16a2() < 0.26 ? "gold" : "green";
    if (_0x21198d > _0x589c6c - 140) {
      let _0x4ea468 = _0x21198d - (_0x589c6c - 140);
      let _0x587296 = _0x4ea468 % 10;
      let _0x59b5d6 = _0x5f16a2();
      let _0x3e6156 = _0x587296 * Math.PI / 5 + Math.PI / 2;
      let _0x1fd790 = (_0x587296 + 1) * Math.PI / 5 + Math.PI / 2;
      let _0x34ba94 = _0x587296 % 2 === 0 ? 0.44 : 0.2;
      let _0x48e6ea = _0x587296 % 2 === 0 ? 0.2 : 0.44;
      _0x10b0bd = [Math.cos(_0x3e6156) * _0x34ba94 * (1 - _0x59b5d6) + Math.cos(_0x1fd790) * _0x48e6ea * _0x59b5d6, 3.95 + Math.sin(_0x3e6156) * _0x34ba94 * (1 - _0x59b5d6) + Math.sin(_0x1fd790) * _0x48e6ea * _0x59b5d6, (_0x5f16a2() - 0.5) * 0.08];
      _0xb9a7d3 = "bright";
    }
    let _0x2a1acb = Math.sqrt(_0x5f16a2()) * 19.6;
    let _0x415027 = (_0x5f16a2() - 0.5) * 22;
    let _0x3fd81f = _0x5f16a2() * Math.PI * 2;
    let _0x594ced = _0x2a1acb * Math.cos(_0x3fd81f);
    let _0x3cc6cb = _0x2a1acb * Math.sin(_0x3fd81f);
    let _0x1e8d45 = [_0x594ced, _0x415027 + Math.sin(_0x594ced * 0.55) * 0.5, _0x3cc6cb];
    let _0x206a6e = Math.sqrt(_0x5f16a2());
    let _0x1e1a17 = _0x5f16a2() * Math.PI * 2;
    let _0x2cf96a = _0x44d1a6 + _0x692fb9 * 5;
    let _0x1cd1ba = 2.35 + _0x206a6e * 0.57 * Math.cos(_0x1e1a17) + Math.sin(_0x2cf96a * 15) * 0.07;
    let _0x51c22e = _0xb9a7d3 === "bright" ? 0.46 + Math.cos(_0x1e1a17) * 0.07 : _0x206a6e * 0.37 * Math.sin(_0x1e1a17);
    let _0x51ce27 = [Math.cos(_0x2cf96a) * _0x1cd1ba, Math.sin(_0x2cf96a) * _0x1cd1ba, _0x51c22e];
    let _0x2f700b = _0x44d1a6;
    let _0x297a02 = Math.sqrt(_0x5f16a2());
    let _0x1c508b = [Math.sin(_0x2f700b) ** 3 * 16 * 0.23 * _0x297a02, (Math.cos(_0x2f700b) * 13 - Math.cos(_0x2f700b * 2) * 5 - Math.cos(_0x2f700b * 3) * 2 - Math.cos(_0x2f700b * 4)) * 0.23 * _0x297a02 + 0.4, (_0x5f16a2() - 0.5) * 1.15];
    let _0xdbc2a9 = {
      tree: _0x10b0bd,
      cloud: _0x1e8d45,
      ring: _0x51ce27,
      heart: _0x1c508b,
      color: _0xb9a7d3,
      accent: _0xd979f9(),
      ribbon: _0x48f625 && _0xb9a7d3 === "gold",
      size: (0.022 + _0x5f16a2() * 0.035) * (_0xb9a7d3 === "red" ? 1.4 : _0x48f625 ? 1.3 : 1),
      phase: _0x5f16a2() * Math.PI * 2
    };
    _0xdbc2a9.treeTint = ne(_0xdbc2a9);
    _0x4561e8.push(_0xdbc2a9);
  }
  return _0x4561e8;
}
function Oe(_0x1b73c0, _0x3a7d79) {
  if (_0x1b73c0 === 0) {
    return -1;
  } else if (_0x3a7d79 >= 0 && _0x3a7d79 < _0x1b73c0) {
    return (_0x3a7d79 + 1) % _0x1b73c0;
  } else {
    return 0;
  }
}
function We(_0x2bb54c, _0xb74e1b, _0x5d37f5) {
  let _0x517c9d = _0x2bb54c.indexOf(_0xb74e1b);
  let _0x1003af = _0x2bb54c.indexOf(_0x5d37f5);
  if (!(_0x517c9d < 0) && !(_0x1003af < 0) && _0x517c9d !== _0x1003af) {
    _0x2bb54c.splice(_0x517c9d, 1);
    _0x2bb54c.splice(_0x1003af, 0, _0xb74e1b);
  }
}
var se = _0x92f7bd => Math.max(0, Math.min(1, _0x92f7bd));
function re(_0x259d41, _0x47783b) {
  let _0x567d49 = _0x259d41[0];
  let _0x3c57d2 = _0x259d41[9];
  return Math.hypot(_0x567d49.x - _0x3c57d2.x, (_0x567d49.y - _0x3c57d2.y) * _0x47783b);
}
var Ft = class {
  constructor() {
    this.reset();
  }
  reset() {
    this.gap = null;
    this.time = null;
  }
  update(_0x34b150, _0x3368d0, _0x148451, _0x696164) {
    let _0x4822a9 = (_0x3368d0 - this.time) / 1000;
    let _0x1ec558 = this.gap !== null && _0x4822a9 > 0 && _0x4822a9 < 0.25;
    let _0x2b10a6 = Math.max(0.005, Math.min(0.014, (_0x148451 || 0.09) * 0.09));
    let _0x2dcd77 = _0x696164 + _0x2b10a6;
    let _0x1e1b6d = Math.max(0.08, 0.76 - _0x696164) - _0x2b10a6 * 2;
    let _0x49a871 = _0x229c48 => {
      let _0xf0484 = se((_0x229c48 - _0x2dcd77) / _0x1e1b6d);
      return _0xf0484 * _0xf0484 * (3 - _0xf0484 * 2);
    };
    let _0x17e070 = this.gap;
    this.gap = _0x1ec558 ? Math.max(_0x34b150 - _0x2b10a6, Math.min(_0x34b150 + _0x2b10a6, _0x17e070)) : _0x34b150;
    this.time = _0x3368d0;
    let _0x12c286 = _0x49a871(this.gap);
    let _0x3ca7ae = _0x1ec558 ? (_0x12c286 - _0x49a871(_0x17e070)) * _0x1e1b6d : 0;
    return {
      spread: _0x12c286,
      speed: Math.max(0, _0x3ca7ae / Math.max(0.025, _0x4822a9) - 0.12)
    };
  }
};
function ze(_0x33cb49, _0x5d6b6b, _0x2c463e, _0x41fa3b, _0x3b46a8) {
  let _0x43acb8 = _0x33cb49 + _0x5d6b6b;
  let _0x2c33c7 = Math.min(12, Math.max(0, _0x43acb8 - _0x41fa3b)) * _0x2c463e;
  return {
    distance: Math.min(_0x3b46a8, _0x43acb8 - _0x2c33c7),
    offset: _0x2c33c7
  };
}
function qe(_0x108cb4, _0x54de56, _0x18d874, _0x344447, _0x42619a = [0, 0, 0]) {
  let _0x48eeca = Math.hypot(_0x54de56[0] - _0x42619a[0], _0x54de56[1] - _0x42619a[1], _0x54de56[2] - _0x42619a[2]);
  if (_0x344447 === "palmScatter") {
    let _0x1c6c4a = Math.min(0.32, _0x48eeca * 0.014);
    let _0x2a0881 = se((_0x18d874 - _0x1c6c4a) / 1.55);
    let _0x27edd7 = _0x2a0881 * _0x2a0881 * (3 - _0x2a0881 * 2);
    return _0x108cb4.map((_0xc4a9b, _0x208e87) => _0xc4a9b + (_0x54de56[_0x208e87] - _0xc4a9b) * _0x27edd7);
  }
  let _0x113db2 = se(_0x344447 === "scatter" ? (_0x18d874 - _0x48eeca * 0.045) / 1.35 : _0x18d874 / 2.35);
  let _0x1b6e06 = _0x113db2 * _0x113db2 * (3 - _0x113db2 * 2);
  if (_0x344447 === "spiral") {
    let _0x46a334 = Math.atan2(_0x108cb4[2], _0x108cb4[0]);
    let _0x13f3c8 = Math.atan2(_0x54de56[2], _0x54de56[0]);
    let _0x469958 = Math.atan2(Math.sin(_0x13f3c8 - _0x46a334), Math.cos(_0x13f3c8 - _0x46a334));
    let _0x2ce55c = _0x46a334 + (_0x469958 + Math.PI * 4) * _0x1b6e06;
    let _0xcf8cc5 = Math.hypot(_0x108cb4[0], _0x108cb4[2]) * (1 - _0x1b6e06) + Math.hypot(_0x54de56[0], _0x54de56[2]) * _0x1b6e06 + Math.sin(_0x113db2 * Math.PI) * 0.8;
    return [Math.cos(_0x2ce55c) * _0xcf8cc5, _0x108cb4[1] + (_0x54de56[1] - _0x108cb4[1]) * _0x1b6e06 + Math.sin(_0x113db2 * Math.PI) * 0.6, Math.sin(_0x2ce55c) * _0xcf8cc5];
  }
  return _0x108cb4.map((_0xa06de0, _0x3fbaa3) => _0xa06de0 + (_0x54de56[_0x3fbaa3] - _0xa06de0) * _0x1b6e06);
}
var Ro = {
  treeBrightness: [50, 150],
  cloudBrightness: [50, 170],
  glow: [0, 150],
  twinkle: [0, 130]
};
var ko = ["accent", "balanced", "lush"];
var Ho = ["reflection", "foreground", "crystals", "decorations", "photoLight", "bellSound"];
var ae = "christmas-lighting-v1";
var At = 21;
var je = 21;
var Fo = {
  photoCount: At,
  decorationCount: je
};
var Ao = {
  photoCount: " 颗",
  decorationCount: " 件"
};
var Lt = Object.freeze({
  treeBrightness: 100,
  cloudBrightness: 100,
  glow: 100,
  twinkle: 100,
  greenery: "balanced",
  photoCount: 7,
  reflection: !0,
  foreground: !0,
  crystals: !0,
  decorations: !0,
  decorationCount: je,
  photoLight: !0,
  bellSound: !1
});
function le(_0x5b6e97) {
  const _0x24c9f3 = {
    ...Lt
  };
  let _0x252f8c = _0x24c9f3;
  if (!_0x5b6e97 || typeof _0x5b6e97 != "object") {
    return _0x252f8c;
  }
  for (let [_0x431dda, _0x206f20] of Object.entries(Fo)) {
    if (Number.isFinite(_0x5b6e97[_0x431dda])) {
      _0x252f8c[_0x431dda] = Math.min(_0x206f20, Math.max(1, Math.round(_0x5b6e97[_0x431dda])));
    }
  }
  for (let [_0x2bc10c, [_0x2da105, _0x28afa0]] of Object.entries(Ro)) {
    let _0x323c83 = _0x5b6e97[_0x2bc10c];
    if (Number.isFinite(_0x323c83)) {
      _0x252f8c[_0x2bc10c] = Math.max(_0x2da105, Math.min(_0x28afa0, _0x323c83));
    }
  }
  if (ko.includes(_0x5b6e97.greenery)) {
    _0x252f8c.greenery = _0x5b6e97.greenery;
  }
  for (let _0x3d36e2 of Ho) {
    if (typeof _0x5b6e97[_0x3d36e2] == "boolean") {
      _0x252f8c[_0x3d36e2] = _0x5b6e97[_0x3d36e2];
    }
  }
  return _0x252f8c;
}
var Ue = "christmas-lighting-config-version";
function Ne(_0x45abb4, _0x20e58a, _0x507369 = null, _0x62826e = null) {
  const _0xe692cf = {
    ...Lt
  };
  let _0xd40a35 = _0x507369 ? le(_0x507369) : _0xe692cf;
  let _0x5958b5 = [..._0x45abb4.querySelectorAll("input[name], select[name]")];
  let _0x26f156;
  let _0x1cedb0 = null;
  try {
    _0x1cedb0 = localStorage.getItem(Ue);
  } catch {}
  if (_0x62826e && _0x1cedb0 !== String(_0x62826e)) {
    const _0x26b907 = {
      ..._0xd40a35
    };
    _0x26f156 = _0x26b907;
    try {
      localStorage.setItem(ae, JSON.stringify(_0x26f156));
      localStorage.setItem(Ue, String(_0x62826e));
    } catch {}
  } else {
    try {
      let _0x3c0daf = JSON.parse(localStorage.getItem(ae));
      const _0x54395e = {
        ..._0xd40a35
      };
      _0x26f156 = _0x3c0daf ? le(_0x3c0daf) : _0x54395e;
    } catch {
      const _0x163ab9 = {
        ..._0xd40a35
      };
      _0x26f156 = _0x163ab9;
    }
  }
  let _0x56094b = () => {
    for (let _0x446669 of _0x5958b5) {
      let _0x8ce6a4 = _0x26f156[_0x446669.name];
      if (_0x446669.type === "checkbox") {
        _0x446669.checked = _0x8ce6a4;
      } else {
        _0x446669.value = String(_0x8ce6a4);
      }
      if (_0x446669.name === "decorationCount") {
        _0x446669.disabled = !_0x26f156.decorations;
      }
      if (_0x446669.type === "range") {
        _0x45abb4.querySelector(`output[for="${_0x446669.id}"]`).value = _0x8ce6a4 + (Ao[_0x446669.name] ?? "%");
      }
    }
    _0x20e58a(_0x26f156);
  };
  let _0x544c15 = () => {
    try {
      localStorage.setItem(ae, JSON.stringify(_0x26f156));
    } catch {}
  };
  _0x45abb4.addEventListener("input", _0x24bf5d => {
    let _0x327d7a = _0x24bf5d.target;
    if (!_0x5958b5.includes(_0x327d7a)) {
      return;
    }
    let _0x2c6de5 = _0x327d7a.value;
    if (_0x327d7a.type === "checkbox") {
      _0x2c6de5 = _0x327d7a.checked;
    }
    if (_0x327d7a.type === "range") {
      _0x2c6de5 = _0x327d7a.valueAsNumber;
    }
    _0x26f156 = le({
      ..._0x26f156,
      [_0x327d7a.name]: _0x2c6de5
    });
    _0x56094b();
  });
  _0x45abb4.addEventListener("change", _0x544c15);
  _0x45abb4.addEventListener("reset", _0x5cf801 => {
    _0x5cf801.preventDefault();
    _0x26f156 = {
      ..._0xd40a35
    };
    _0x56094b();
    _0x544c15();
  });
  _0x56094b();
}
function Lo(_0x394505) {
  let _0xde5857 = Array.from({
    length: 12
  }, () => ({
    weight: 0,
    r: 0,
    g: 0,
    b: 0
  }));
  for (let _0x74af66 = 0; _0x74af66 + 3 < _0x394505.length; _0x74af66 += 4) {
    let [_0x49da9c, _0x39ea1f, _0x593a4a, _0x140fc0] = [_0x394505[_0x74af66], _0x394505[_0x74af66 + 1], _0x394505[_0x74af66 + 2], _0x394505[_0x74af66 + 3]];
    let _0x48e140 = Math.max(_0x49da9c, _0x39ea1f, _0x593a4a);
    let _0x1890cc = _0x48e140 - Math.min(_0x49da9c, _0x39ea1f, _0x593a4a);
    if (_0x140fc0 < 128 || _0x48e140 < 36 || _0x1890cc < 20) {
      continue;
    }
    let _0x898a5 = _0x48e140 === _0x49da9c ? (_0x39ea1f - _0x593a4a) / _0x1890cc : _0x48e140 === _0x39ea1f ? 2 + (_0x593a4a - _0x49da9c) / _0x1890cc : 4 + (_0x49da9c - _0x39ea1f) / _0x1890cc;
    if (_0x898a5 < 0) {
      _0x898a5 += 6;
    }
    let _0x2f6bd7 = _0xde5857[Math.floor(_0x898a5 * 2) % 12];
    let _0x2e2f44 = _0x1890cc * _0x140fc0 / 255;
    _0x2f6bd7.weight += _0x2e2f44;
    _0x2f6bd7.r += _0x49da9c * _0x2e2f44;
    _0x2f6bd7.g += _0x39ea1f * _0x2e2f44;
    _0x2f6bd7.b += _0x593a4a * _0x2e2f44;
  }
  let _0x381b78 = _0xde5857.reduce((_0x289e5d, _0x263596) => _0x263596.weight > _0x289e5d.weight ? _0x263596 : _0x289e5d);
  if (!_0x381b78.weight) {
    return 15054713;
  }
  let _0x3dacd9 = 212 / Math.max(_0x381b78.r, _0x381b78.g, _0x381b78.b);
  let _0x4615ff = _0x5acf32 => Math.round(_0x5acf32 * _0x3dacd9 * 0.86 + 28);
  return _0x4615ff(_0x381b78.r) * 65536 + _0x4615ff(_0x381b78.g) * 256 + _0x4615ff(_0x381b78.b);
}
function $e(_0x39ffe9) {
  if (!_0x39ffe9 || typeof document === "undefined") {
    return 15054713;
  }
  let _0x3e7377 = document.createElement("canvas");
  _0x3e7377.width = _0x3e7377.height = 20;
  try {
    const _0x53c605 = {
      willReadFrequently: !0
    };
    let _0x456ef8 = _0x3e7377.getContext("2d", _0x53c605);
    _0x456ef8.drawImage(_0x39ffe9, 0, 0, _0x3e7377.width, _0x3e7377.height);
    return Lo(_0x456ef8.getImageData(0, 0, _0x3e7377.width, _0x3e7377.height).data);
  } catch {
    return 15054713;
  }
}
function _e(_0x31e497, _0x45b024) {
  if (_0x31e497?.animation) {
    if (_0x31e497.arriving) {
      _0x31e497.animation.reverse();
    }
    return _0x31e497.animation;
  } else {
    return _0x45b024();
  }
}
import * as _0xc78009 from "three";
import { mergeGeometries as _0x567eda } from "three/addons/utils/BufferGeometryUtils.js";
var rt = 14922847;
var ce = 11150141;
var So = 1597773;
var Bo = [["bow", 0.697, 102, 0.51, -0.12], ["bauble", 0.09, 315, 0.49, 0.09], ["gift", 0.218, 79, 0.63, -0.1], ["bell", 0.13, 255, 0.59, -0.18], ["bauble", 0.49, 169, 0.39, -0.07], ["gift", 0.533, 278, 0.37, 0.13], ["bell", 0.39, 35, 0.47, 0.16], ["bow", 0.292, 196, 0.72, 0.17], ["bow", 0.32, 118, 0.72, 0.13], ["gift", 0.163, 142, 0.61, 0.12], ["bell", 0.839, 226, 0.275, -0.07], ["bauble", 0.078, 24, 0.57, -0.08], ["gift", 0.349, 225, 0.48, -0.15], ["bell", 0.23, 327, 0.47, -0.14], ["bauble", 0.542, 61, 0.33, 0.12], ["bow", 0.478, 300, 0.47, -0.18], ["bow", 0.59, 171, 0.28, 0.09], ["gift", 0.61, 50, 0.31, 0.09], ["bell", 0.461, 113, 0.44, 0.21], ["bauble", 0.752, 326, 0.26, -0.07], ["bauble", 0.188, 207, 0.4, 0.11]];
function he(_0x1247e6, _0x68626a, _0x1cbd2d) {
  return new _0xc78009.SphereGeometry(1, 20, 14).scale(_0x1247e6, _0x68626a, _0x1cbd2d);
}
function It(_0x1fb66c, _0x2571fb) {
  return new _0xc78009.TorusGeometry(_0x1fb66c, _0x2571fb, 8, 32);
}
function Ve(_0x595408) {
  let _0x178c35 = [];
  let _0x274676 = [];
  for (let _0x188389 = 0; _0x188389 <= 32; _0x188389++) {
    let _0x3be15f = _0x188389 * Math.PI / 16;
    let _0x3f3525 = (1 - Math.cos(_0x3be15f)) * 0.5;
    let _0x39711c = _0x595408 * (0.045 + _0x3f3525 * 0.53);
    let _0x37926f = _0x3f3525 * 0.13 + Math.sin(_0x3be15f) * 0.12;
    let _0x3b908f = 0.045 + _0x3f3525 * 0.14;
    let _0x3460a7 = Math.sin(_0x3be15f) * 0.17;
    _0x178c35.push(_0x39711c, _0x37926f - _0x3b908f, _0x3460a7 - _0x3f3525 * 0.028, _0x39711c, _0x37926f + _0x3b908f, _0x3460a7 + _0x3f3525 * 0.028);
    if (_0x188389) {
      let _0x1b7ac0 = _0x188389 * 2;
      _0x274676.push(_0x1b7ac0 - 2, _0x1b7ac0 - 1, _0x1b7ac0, _0x1b7ac0, _0x1b7ac0 - 1, _0x1b7ac0 + 1);
    }
  }
  let _0x366a44 = new _0xc78009.BufferGeometry();
  _0x366a44.setAttribute("position", new _0xc78009.Float32BufferAttribute(_0x178c35, 3));
  _0x366a44.setIndex(_0x274676);
  _0x366a44.computeVertexNormals();
  return _0x366a44;
}
function Go(_0x507152) {
  let _0x3bdda9 = new _0xc78009.Shape();
  _0x3bdda9.moveTo(0, 0.02);
  _0x3bdda9.quadraticCurveTo(_0x507152 * 0.09, -0.1, _0x507152 * 0.29, -0.32);
  _0x3bdda9.lineTo(_0x507152 * 0.18, -0.3);
  _0x3bdda9.lineTo(_0x507152 * 0.15, -0.42);
  _0x3bdda9.quadraticCurveTo(_0x507152 * 0.02, -0.25, -_0x507152 * 0.055, -0.025);
  _0x3bdda9.closePath();
  return new _0xc78009.ShapeGeometry(_0x3bdda9).rotateX(_0x507152 * 0.19).translate(0, 0, -0.05);
}
function Do(_0x3c992d, _0x1155fe) {
  let _0x59984f = [];
  function _0x41e816(_0x24071a, _0x1883de, _0xca2a34 = 0, _0x4e4e56 = 0, _0x4621ac = 0) {
    let _0x40e50a = _0x24071a.index ? _0x24071a.toNonIndexed() : _0x24071a;
    if (_0x40e50a !== _0x24071a) {
      _0x24071a.dispose();
    }
    _0x40e50a.deleteAttribute("uv");
    _0x40e50a.translate(_0xca2a34, _0x4e4e56, _0x4621ac);
    let _0x5d7324 = new _0xc78009.Color(_0x1883de);
    let _0x5d1b7a = new Float32Array(_0x40e50a.attributes.position.count * 3);
    for (let _0x5f1044 = 0; _0x5f1044 < _0x5d1b7a.length; _0x5f1044 += 3) {
      _0x5d7324.toArray(_0x5d1b7a, _0x5f1044);
    }
    _0x40e50a.setAttribute("color", new _0xc78009.BufferAttribute(_0x5d1b7a, 3));
    _0x59984f.push(_0x40e50a);
  }
  if (_0x3c992d === "bow") {
    for (let _0x4b19c7 of [-1, 1]) {
      _0x41e816(Ve(_0x4b19c7), ce);
      _0x41e816(Go(_0x4b19c7), 9247543);
    }
    _0x41e816(he(0.115, 0.109, 0.096), ce, 0, 0.008, 0.06);
  } else if (_0x3c992d === "gift") {
    _0x41e816(new _0xc78009.BoxGeometry(0.69, 0.58, 0.64), _0x1155fe, 0, -0.04);
    _0x41e816(new _0xc78009.BoxGeometry(0.74, 0.13, 0.69), _0x1155fe, 0, 0.244);
    _0x41e816(new _0xc78009.BoxGeometry(0.12, 0.65, 0.7), rt);
    _0x41e816(new _0xc78009.BoxGeometry(0.75, 0.65, 0.11), rt);
    for (let _0x284938 of [-1, 1]) {
      _0x41e816(Ve(_0x284938).scale(0.47, 0.47, 0.55), rt, 0, 0.36);
    }
  } else if (_0x3c992d === "bell") {
    let _0x354fc2 = [[0.018, 0.35], [0.13, 0.33], [0.21, 0.24], [0.25, 0.1], [0.28, -0.08], [0.33, -0.18], [0.4, -0.24], [0.4, -0.28], [0.35, -0.27], [0.28, -0.2], [0.22, 0.04], [0.14, 0.2], [0.018, 0.24]];
    _0x41e816(new _0xc78009.LatheGeometry(_0x354fc2.map(([_0x2d4573, _0x128dba]) => new _0xc78009.Vector2(_0x2d4573, _0x128dba)), 32), rt);
    _0x41e816(It(0.37, 0.025).rotateX(Math.PI / 2), 16768138, 0, -0.25);
    _0x41e816(he(0.095, 0.12, 0.095), 13080651, 0, -0.31);
    _0x41e816(It(0.081, 0.023), rt, 0, 0.405);
  } else {
    _0x41e816(he(0.34, 0.37, 0.34), _0x1155fe);
    _0x41e816(It(0.339, 0.012).rotateX(Math.PI / 2), rt);
    _0x41e816(new _0xc78009.CylinderGeometry(0.085, 0.113, 0.105, 12), rt, 0, 0.37);
    _0x41e816(It(0.059, 0.015), rt, 0, 0.466);
  }
  let _0x5390b4 = _0x567eda(_0x59984f);
  _0x59984f.forEach(_0x21f2c5 => _0x21f2c5.dispose());
  return _0x5390b4;
}
function Xe() {
  let _0xb2bcbf = new _0xc78009.Group();
  let _0x2efe3d = new _0xc78009.MeshStandardMaterial({
    vertexColors: !0,
    metalness: 0.48,
    roughness: 0.32,
    side: _0xc78009.DoubleSide,
    alphaHash: !0
  });
  for (let [_0xdb3ec6, [_0x153ccc, _0x1d6b5f, _0x10ee2c, _0x9ff38a, _0x5945dc]] of Bo.entries()) {
    let _0x4751eb = _0xc78009.MathUtils.degToRad(_0x10ee2c);
    let _0x461ebd = (1 - _0x1d6b5f) * 2.6 * (1 - _0x1d6b5f * 5 % 1 * 0.22) * 1.08;
    let _0x4b58bc = new _0xc78009.Mesh(Do(_0x153ccc, _0xdb3ec6 % 2 ? ce : So), _0x2efe3d);
    _0x4b58bc.name = _0x153ccc;
    _0x4b58bc.position.set(_0x461ebd * Math.cos(_0x4751eb), _0x1d6b5f * 6.8 - 3.2, _0x461ebd * Math.sin(_0x4751eb));
    _0x4b58bc.rotation.order = "YXZ";
    _0x4b58bc.rotation.set(0.06, Math.PI / 2 - _0x4751eb + (_0x153ccc === "gift" ? 0.32 : 0), _0x5945dc);
    _0x4b58bc.scale.setScalar(_0x9ff38a);
    let _0xe5c1cc = Math.PI / 2 + _0xdb3ec6 * 8 % 21 * Math.PI * 2 / 21;
    let _0x280b67 = _0xdb3ec6 === 0 ? 2.57 : 2.09 + Math.sin(_0xdb3ec6 * 1.8) * 0.08;
    _0x4b58bc.userData.treePose = {
      position: _0x4b58bc.position.clone(),
      rotation: _0x4b58bc.quaternion.clone(),
      size: _0x9ff38a
    };
    _0x4b58bc.userData.wreathPose = {
      position: new _0xc78009.Vector3(_0x280b67 * Math.cos(_0xe5c1cc), _0x280b67 * Math.sin(_0xe5c1cc), _0xdb3ec6 === 0 ? 0.69 : 0.53),
      rotation: new _0xc78009.Quaternion().setFromEuler(new _0xc78009.Euler(0.04, _0x153ccc === "gift" ? 0.28 : 0, _0x5945dc * 0.8)),
      size: _0xdb3ec6 === 0 ? 1.42 : _0x9ff38a * 0.92
    };
    _0xb2bcbf.add(_0x4b58bc);
  }
  const _0x4a11f0 = {
    group: _0xb2bcbf,
    material: _0x2efe3d
  };
  return _0x4a11f0;
}
import * as _0x511c83 from "three";
function Ye() {
  let _0x274974 = ot(2512);
  let _0x448ab6 = [];
  let _0x499556 = [];
  let _0x55a1f2 = [2574958, 4091542, 7317708, 11064556, 14282495].map(_0x12abe8 => new _0x511c83.Color(_0x12abe8));
  let _0x235310 = Math.PI * 2;
  function _0xfd59bc(_0x19b336, _0x3dfd52, _0x5e844b, _0x1c7305) {
    _0x448ab6.push(..._0x19b336, ..._0x3dfd52, ..._0x5e844b);
    for (let _0x5333ca = 0; _0x5333ca < 3; _0x5333ca++) {
      _0x499556.push(_0x1c7305.r, _0x1c7305.g, _0x1c7305.b);
    }
  }
  for (let _0x244386 = 0; _0x244386 < 210; _0x244386++) {
    let _0x227b93 = _0x235310 * (_0x244386 + _0x274974() * 0.6) / 210;
    let _0x70dcf1 = _0x244386 % 3 - 1;
    let _0x1fab3d = 2.32 + _0x70dcf1 * 0.3 + (_0x274974() - 0.5) * 0.16;
    let _0x24696d = _0x1fab3d * Math.cos(_0x227b93);
    let _0x128c3e = _0x1fab3d * Math.sin(_0x227b93);
    let _0x21ebbe = 0.13 - Math.abs(_0x70dcf1) * 0.095 + (_0x274974() - 0.5) * 0.22;
    let _0x35f6b1 = _0x227b93 + Math.PI / 2 - _0x70dcf1 * 0.62 + (_0x274974() - 0.5) * 0.42;
    let _0x179cd1 = Math.cos(_0x35f6b1);
    let _0x14b555 = Math.sin(_0x35f6b1);
    let _0x76dc18 = 0.44 + _0x274974() * 0.33;
    let _0x89db25 = _0x55a1f2[Math.floor(_0x274974() * _0x55a1f2.length)];
    for (let _0x3b8277 = 0; _0x3b8277 < 12; _0x3b8277++) {
      let _0x450c6f = _0x3b8277 / 12;
      for (let _0x3d6ec3 of [-1, 1]) {
        let _0x7c77aa = _0x24696d + _0x179cd1 * _0x450c6f * _0x76dc18;
        let _0x5e5ebf = _0x128c3e + _0x14b555 * _0x450c6f * _0x76dc18;
        let _0x45df51 = _0x21ebbe + _0x450c6f * 0.16;
        let _0x1b47ac = (0.1 + (1 - _0x450c6f) * 0.19) * (0.85 + _0x274974() * 0.3);
        let _0x27f2c1 = _0x179cd1 * 0.63 - _0x3d6ec3 * _0x14b555 * 0.78;
        let _0xd829db = _0x14b555 * 0.63 + _0x3d6ec3 * _0x179cd1 * 0.78;
        let _0x2aa6ec = _0x7c77aa + _0x1b47ac * _0x27f2c1 * 0.37;
        let _0x453af6 = _0x5e5ebf + _0x1b47ac * _0xd829db * 0.37;
        let _0x17799e = 0.018 + (1 - _0x450c6f) * 0.012;
        let _0x448528 = [_0x2aa6ec - _0xd829db * _0x17799e, _0x453af6 + _0x27f2c1 * _0x17799e, _0x45df51 + 0.02];
        let _0x13528c = [_0x2aa6ec + _0xd829db * _0x17799e, _0x453af6 - _0x27f2c1 * _0x17799e, _0x45df51 + 0.02];
        let _0x8ba481 = [_0x2aa6ec, _0x453af6, _0x45df51 + 0.045];
        let _0x2734e1 = [_0x7c77aa + _0x27f2c1 * _0x1b47ac, _0x5e5ebf + _0xd829db * _0x1b47ac, _0x45df51 + 0.07];
        _0xfd59bc([_0x7c77aa, _0x5e5ebf, _0x45df51], _0x448528, _0x8ba481, _0x89db25);
        _0xfd59bc([_0x7c77aa, _0x5e5ebf, _0x45df51], _0x8ba481, _0x13528c, _0x89db25);
        _0xfd59bc(_0x448528, _0x2734e1, _0x8ba481, _0x89db25);
        _0xfd59bc(_0x8ba481, _0x2734e1, _0x13528c, _0x89db25);
      }
    }
  }
  let _0x103f59 = new _0x511c83.BufferGeometry();
  _0x103f59.setAttribute("position", new _0x511c83.Float32BufferAttribute(_0x448ab6, 3));
  _0x103f59.setAttribute("color", new _0x511c83.Float32BufferAttribute(_0x499556, 3));
  _0x103f59.computeVertexNormals();
  const _0x5db3d9 = {
    color: 11146801,
    roughness: 0.33,
    metalness: 0.12,
    alphaHash: !0
  };
  let _0x210aff = new _0x511c83.Mesh(_0x103f59, new _0x511c83.MeshStandardMaterial({
    vertexColors: !0,
    roughness: 0.76,
    side: _0x511c83.DoubleSide,
    alphaHash: !0
  }));
  let _0x458499 = new _0x511c83.InstancedMesh(new _0x511c83.SphereGeometry(1, 10, 8), new _0x511c83.MeshStandardMaterial(_0x5db3d9), 36);
  let _0x1fad44 = new _0x511c83.Object3D();
  for (let _0x12113a = 0; _0x12113a < 36; _0x12113a++) {
    let _0x166ee = Math.floor(_0x12113a / 3);
    let _0x3398d2 = _0x235310 * (_0x166ee + 0.29) / 12;
    let _0x36af58 = 2.4 + Math.sin(_0x166ee * 2.4) * 0.23;
    let _0x19b3fd = _0x235310 * (_0x12113a % 3) / 3 + _0x166ee;
    _0x1fad44.position.set(_0x36af58 * Math.cos(_0x3398d2) + Math.cos(_0x19b3fd) * 0.085, _0x36af58 * Math.sin(_0x3398d2) + Math.sin(_0x19b3fd) * 0.085, 0.42 + _0x274974() * 0.05);
    _0x1fad44.scale.setScalar(0.075 + _0x274974() * 0.028);
    _0x1fad44.updateMatrix();
    _0x458499.setMatrixAt(_0x12113a, _0x1fad44.matrix);
  }
  let _0x3afb9a = new _0x511c83.Group();
  _0x3afb9a.add(_0x210aff, _0x458499);
  _0x3afb9a.visible = !1;
  return _0x3afb9a;
}
var vt = -3.5;
var $o = 0.56;
var Ze = [[0.31, 69, 0.9, 1.05], [0.605, 138, 0.96, 0.86], [0.135, 351, 0.86, 0.96], [0.445, 237, 0.82, 0.82], [0.79, 60, 0.91, 0.68], [0.225, 228, 0.96, 0.79], [0.515, 3, 0.84, 0.94], [0.355, 165, 0.98, 0.7], [0.085, 111, 0.79, 0.81], [0.655, 294, 0.85, 0.72], [0.398, 321, 0.94, 0.8], [0.178, 282, 0.82, 0.84], [0.475, 87, 0.89, 0.69], [0.716, 198, 0.97, 0.63], [0.262, 15, 0.81, 0.72], [0.113, 177, 0.94, 0.7], [0.562, 207, 0.95, 0.7], [0.335, 258, 0.83, 0.65], [0.205, 108, 0.91, 0.63], [0.418, 135, 0.87, 0.69], [0.155, 57, 0.98, 0.73]].map(([_0x5647fd, _0x3e35bf, _0x4086f3, _0x20292d]) => {
  let _0x218820 = _0xde08e9.MathUtils.degToRad(_0x3e35bf);
  let _0x22bfe3 = (1 - _0x5647fd) * 2.6 * (1 - _0x5647fd * 5 % 1 * 0.22) * _0x4086f3;
  return {
    position: [Math.cos(_0x218820) * _0x22bfe3, _0x5647fd * 6.8 - 3.2, Math.sin(_0x218820) * _0x22bfe3],
    scale: _0x20292d
  };
});
var _o = new _0xde08e9.Color("#07140f");
var Vo = new _0xde08e9.Color("#101e38");
var Xo = {
  gold: [14070140, 2.4],
  green: [1529153, 1.2],
  red: [8660538, 1.2],
  bright: [16770740, 4]
};
var Yo = {
  gold: [16762729, 2.3],
  green: [2596432, 1.42],
  red: [15160931, 1.56],
  bright: [16772304, 3.3],
  jade: [6608001, 1.65],
  ice: [8898554, 1.77],
  rose: [16092855, 1.51],
  champagne: [16770482, 2]
};
var Zo = {
  gold: [16763776, 3],
  green: [6012829, 1.5],
  red: [13849963, 1.7],
  bright: [16770740, 4]
};
var Ke = {
  classic: {
    pineBackground: _o,
    cloudBackground: Vo,
    basePalette: Xo,
    treePalette: Yo,
    cloudPalette: Zo
  },
  ice: {
    pineBackground: new _0xde08e9.Color("#06101e"),
    cloudBackground: new _0xde08e9.Color("#0d1d3a"),
    basePalette: {
      gold: [15980960, 1.1],
      green: [5941503, 2.7],
      red: [15980960, 0.95],
      bright: [16774888, 3.4]
    },
    treePalette: {
      gold: [15980960, 1.15],
      green: [5941503, 2.7],
      red: [15980960, 0.9],
      bright: [16774888, 3.2],
      jade: [5941503, 2.7],
      ice: [5941503, 3.0],
      rose: [16771006, 0.95],
      champagne: [16771006, 0.9]
    },
    cloudPalette: {
      gold: [15980960, 1.45],
      green: [5941503, 2.9],
      red: [15980960, 1.05],
      bright: [16774888, 3.6]
    }
  },
  rose: {
    pineBackground: new _0xde08e9.Color("#190a14"),
    cloudBackground: new _0xde08e9.Color("#1f122d"),
    basePalette: {
      gold: [15775912, 2.35],
      green: [7219787, 1.25],
      red: [11877478, 1.3],
      bright: [16770799, 3.9]
    },
    treePalette: {
      gold: [16762805, 2.25],
      green: [13194626, 1.42],
      red: [15756699, 1.58],
      bright: [16773365, 3.35],
      jade: [14711460, 1.65],
      ice: [14201599, 1.72],
      rose: [16751042, 1.75],
      champagne: [16769487, 2.05]
    },
    cloudPalette: {
      gold: [16763832, 2.95],
      green: [14056611, 1.55],
      red: [15231897, 1.7],
      bright: [16771312, 4]
    }
  },
  champagne: {
    pineBackground: new _0xde08e9.Color("#120e07"),
    cloudBackground: new _0xde08e9.Color("#171a2b"),
    basePalette: {
      gold: [15254650, 2.45],
      green: [7230246, 1.25],
      red: [11037750, 1.25],
      bright: [16773320, 4]
    },
    treePalette: {
      gold: [16766074, 2.35],
      green: [12751686, 1.42],
      red: [15111507, 1.52],
      bright: [16774100, 3.45],
      jade: [14267244, 1.65],
      ice: [16769960, 1.78],
      rose: [15906172, 1.52],
      champagne: [16772032, 2.15]
    },
    cloudPalette: {
      gold: [16766597, 3.05],
      green: [13608544, 1.55],
      red: [14585424, 1.68],
      bright: [16773324, 4]
    }
  }
};
var de = ([_0x134ae2, _0x200c2f]) => new _0xde08e9.Color(_0x134ae2).multiplyScalar(_0x200c2f);
var St = class {
  constructor(_0x377614, _0x224645 = {}) {
    this.theme = Ke[_0x224645?.theme] || Ke.classic;
    this.container = _0x377614;
    this.shape = "tree";
    this.spread = 1;
    this.spreadTarget = 1;
    this.photos = [];
    this.hovered = -1;
    this.selected = -1;
    this.spin = 0;
    this.low = !1;
    this.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.autoRotate = !this.reduced;
    this.scene = new _0xde08e9.Scene();
    this.scene.background = this.theme.pineBackground.clone();
    this.scene.fog = new _0xde08e9.FogExp2(this.theme.pineBackground, 0.021);
    this.renderer = new _0xde08e9.WebGLRenderer({
      antialias: !0,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    this.renderer.toneMapping = _0xde08e9.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.85;
    _0x377614.append(this.renderer.domElement);
    this.camera = new _0xde08e9.PerspectiveCamera(40, 1, 0.1, 100);
    this.camera.position.set(0, 1.2, 14.6);
    this.controls = new _0x5df03b(this.camera, this.renderer.domElement);
    this.controls.target.set(0, 0.25, 0);
    this.controls.enableDamping = !0;
    this.controls.enablePan = !1;
    this.controls.minDistance = 3;
    this.controls.maxDistance = 25;
    this.controls.maxPolarAngle = Math.PI * 0.75;
    let _0x594e36 = new _0xde08e9.PMREMGenerator(this.renderer);
    let _0x3c3c62 = new _0x1465af();
    this.env = _0x594e36.fromScene(_0x3c3c62, 0.04);
    this.scene.environment = this.env.texture;
    _0x3c3c62.dispose();
    _0x594e36.dispose();
    this.scene.environmentIntensity = 0.65;
    this.scene.add(new _0xde08e9.HemisphereLight(16772562, 2761504, 1.05));
    let _0x45bd6a = new _0xde08e9.DirectionalLight(16769716, 3.1);
    _0x45bd6a.position.set(3, 6, 6);
    this.scene.add(_0x45bd6a);
    let _0x53db0d = new _0xde08e9.PointLight(16764562, 78, 25);
    _0x53db0d.position.set(-4, 3, -3);
    this.scene.add(_0x53db0d);
    this.group = new _0xde08e9.Group();
    this.scene.add(this.group);
    this.particles = De();
    this.positions = this.particles.map(_0x5b4571 => new _0xde08e9.Vector3(..._0x5b4571.tree));
    this.dummy = new _0xde08e9.Object3D();
    let _0x4e4560 = new _0xde08e9.Shape();
    for (let _0x5616f8 = 0; _0x5616f8 < 8; _0x5616f8++) {
      let _0x3ebd21 = _0x5616f8 * Math.PI / 4;
      let _0x44de08 = _0x5616f8 % 2 ? 0.19 : 1.45;
      let _0x25f00d = Math.cos(_0x3ebd21) * _0x44de08;
      let _0x4f9fe3 = Math.sin(_0x3ebd21) * _0x44de08;
      if (_0x5616f8 === 0) {
        _0x4e4560.moveTo(_0x25f00d, _0x4f9fe3);
      } else {
        _0x4e4560.lineTo(_0x25f00d, _0x4f9fe3);
      }
    }
    _0x4e4560.closePath();
    this.sphere = new _0xde08e9.ShapeGeometry(_0x4e4560);
    this.photoTint = {
      uPhotoCenter: {
        value: new _0xde08e9.Vector3()
      },
      uPhotoColor: {
        value: new _0xde08e9.Color()
      },
      uPhotoStrength: {
        value: 0
      }
    };
    this.lighting = Lt;
    this.batches = [];
    this.rebuildParticleBatches();
    this.dive = 0;
    this.diveOffset = 0;
    this.treeLight = 1;
    this.cloudLight = 0;
    this.wreathLight = 0;
    this.heartLight = 0;
    this.detailsFade = 1;
    this.edgeHeld = !1;
    this.drift = 1;
    this.cloudTime = 0;
    this.panTarget = new _0xde08e9.Vector2();
    this.panOffset = new _0xde08e9.Vector2();
    this.makeDust();
    this.makeSnow();
    this.makeGround();
    this.makeDistantStars();
    this.makeTreeGlints();
    this.makeForegroundStars();
    this.makeTreeDetails();
    this.composer = new _0x117bbf(this.renderer);
    this.composer.addPass(new _0x22c4d1(this.scene, this.camera));
    this.bloom = new _0x4c68cd(new _0xde08e9.Vector2(800, 600), 0.24, 0.3, 1.15);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new _0x496dce());
    this.resize = () => {
      let _0x2172eb = innerWidth;
      let _0x199281 = innerHeight;
      this.camera.aspect = _0x2172eb / _0x199281;
      this.camera.updateProjectionMatrix();
      this.resizeDistantStars();
      this.renderer.setSize(_0x2172eb, _0x199281);
      this.composer.setSize(_0x2172eb, _0x199281);
    };
    addEventListener("resize", this.resize);
    this.resize();
    this.last = 0;
    this.renderer.setAnimationLoop(_0x4acbd5 => this.animate(_0x4acbd5));
  }
  rebuildParticleBatches() {
    for (let {
      mesh: _0x200fb1
    } of this.batches) {
      this.group.remove(_0x200fb1);
      _0x200fb1.dispose();
      _0x200fb1.material.dispose();
    }
    let _0xa21314 = new Map();
    this.particles.forEach((_0x22347e, _0x145a48) => {
      let _0x354321 = `${_0x22347e.color}:${_0x22347e.treeTint}`;
      if (!_0xa21314.has(_0x354321)) {
        _0xa21314.set(_0x354321, []);
      }
      _0xa21314.get(_0x354321).push(_0x145a48);
    });
    this.batches = [..._0xa21314.values()].map(_0x1c61da => {
      let {
        color: _0x4a1807,
        treeTint: _0x1db836
      } = this.particles[_0x1c61da[0]];
      let _0x1c1a96 = de(this.theme.basePalette[_0x4a1807]);
      let _0xec3163 = de(this.theme.treePalette[_0x1db836]);
      let _0xa12860 = de(this.theme.cloudPalette[_0x4a1807]);
      let _0x12fe59 = new _0xde08e9.Color(_0x4a1807 === "bright" ? 15398655 : _0x1db836 === "champagne" ? 14282495 : _0x4a1807 === "red" ? 9422568 : _0x4a1807 === "gold" ? 7317708 : 4091542);
      let _0x4b55f6 = new _0xde08e9.MeshBasicMaterial({
        color: _0xec3163,
        side: _0xde08e9.DoubleSide
      });
      _0x4b55f6.onBeforeCompile = _0x161b59 => {
        Object.assign(_0x161b59.uniforms, this.photoTint);
        _0x161b59.vertexShader = "varying vec3 vPhotoTreePoint;\n" + _0x161b59.vertexShader.replace("#include <begin_vertex>", "\n     #include <begin_vertex>\n     vPhotoTreePoint=instanceMatrix[3].xyz;\n    ");
        _0x161b59.fragmentShader = "\n     varying vec3 vPhotoTreePoint;\n     uniform vec3 uPhotoCenter;\n     uniform vec3 uPhotoColor;\n     uniform float uPhotoStrength;\n    " + _0x161b59.fragmentShader.replace("#include <color_fragment>", "\n     #include <color_fragment>\n     if (uPhotoStrength > .001) {\n      vec3 delta=vPhotoTreePoint-uPhotoCenter;\n      float light=exp(-dot(delta,delta)*1.5)*uPhotoStrength;\n      diffuseColor.rgb=mix(diffuseColor.rgb,uPhotoColor*1.6,light*.34)+uPhotoColor*light*.58;\n     }\n    ");
      };
      let _0x591066 = new _0xde08e9.InstancedMesh(this.sphere, _0x4b55f6, _0x1c61da.length);
      _0x591066.instanceMatrix.setUsage(_0xde08e9.DynamicDrawUsage);
      _0x591066.frustumCulled = !1;
      this.group.add(_0x591066);
      return {
        mesh: _0x591066,
        ids: _0x1c61da,
        baseColor: _0x1c1a96,
        treeColor: _0xec3163,
        cloudColor: _0xa12860,
        wreathColor: _0x12fe59,
        heartColor: new _0xde08e9.Color(0xF1B3C4)
      };
    });
  }
  setLighting(_0x2d0e84) {
    let _0x49b49f = _0x2d0e84.greenery !== this.lighting.greenery;
    if (_0x2d0e84.decorationCount !== this.lighting.decorationCount) {
      this.decorations.group.children.forEach((_0x21fb46, _0x49a549) => {
        _0x21fb46.visible = _0x49a549 < _0x2d0e84.decorationCount;
      });
    }
    this.lighting = _0x2d0e84;
    if (_0x49b49f) {
      for (let _0x35495b of this.particles) {
        _0x35495b.treeTint = ne(_0x35495b, _0x2d0e84.greenery);
      }
      this.rebuildParticleBatches();
      this.updateReflectionColors();
    }
  }
  makeDust() {
    let _0x5d0664 = ot(1225);
    let _0x47089d = [];
    let _0x426405 = [];
    for (let _0x521084 = 0; _0x521084 < 5600; _0x521084++) {
      let _0x57f308 = _0x5d0664() * Math.PI * 2;
      let _0x201987 = 1.7 + _0x5d0664() * 12;
      _0x47089d.push(Math.cos(_0x57f308) * _0x201987, (_0x5d0664() - 0.5) * 16, Math.sin(_0x57f308) * _0x201987);
      let _0x13e531 = 0.4 + _0x5d0664() * 1.5;
      _0x426405.push(_0x13e531, _0x13e531 * 0.88, _0x13e531 * 0.68);
    }
    let _0x1091b8 = new _0xde08e9.BufferGeometry();
    _0x1091b8.setAttribute("position", new _0xde08e9.Float32BufferAttribute(_0x47089d, 3));
    _0x1091b8.setAttribute("color", new _0xde08e9.Float32BufferAttribute(_0x426405, 3));
    let _0x582e70 = new _0xde08e9.PointsMaterial({
      size: 0.035,
      vertexColors: !0,
      transparent: !0,
      depthWrite: !1,
      blending: _0xde08e9.AdditiveBlending
    });
    _0x582e70.onBeforeCompile = _0xfaec68 => {
      _0xfaec68.fragmentShader = _0xfaec68.fragmentShader.replace("#include <alphatest_fragment>", "\n    vec2 d=abs(gl_PointCoord-.5)*2.;\n    diffuseColor.a*=pow(max(0.,1.-sqrt(d.x)-sqrt(d.y)),.7);\n    #include <alphatest_fragment>");
    };
    this.dust = new _0xde08e9.Points(_0x1091b8, _0x582e70);
    this.scene.add(this.dust);
  }
  makeDistantStars() {
    let _0x3d384a = ot(731);
    let _0x4433e8 = new Float32Array(2700);
    let _0x3d9b6b = new Float32Array(2700);
    this.distantSeeds = Array.from({
      length: 900
    }, (_0x2bff59, _0x1a4064) => ({
      x: ((_0x1a4064 % 36 + _0x3d384a()) / 36 - 0.5) * 2.25,
      y: ((Math.floor(_0x1a4064 / 36) + _0x3d384a()) / 25 - 0.5) * 2.25,
      depth: 10 + _0x3d384a() * 16
    }));
    for (let _0x6f6d4 = 0; _0x6f6d4 < 900; _0x6f6d4++) {
      let _0x1c3e43 = 0.5 + _0x3d384a() * 1.2;
      _0x3d9b6b.set([_0x1c3e43 * 1.05, _0x1c3e43 * 0.95, _0x1c3e43 * 0.8], _0x6f6d4 * 3);
    }
    let _0x1f2134 = new _0xde08e9.BufferGeometry();
    _0x1f2134.setAttribute("position", new _0xde08e9.BufferAttribute(_0x4433e8, 3));
    _0x1f2134.setAttribute("color", new _0xde08e9.BufferAttribute(_0x3d9b6b, 3));
    let _0x35cd82 = this.dust.material.clone();
    _0x35cd82.size = 0.085;
    _0x35cd82.opacity = 0.3;
    _0x35cd82.fog = !1;
    _0x35cd82.onBeforeCompile = this.dust.material.onBeforeCompile;
    this.distantStars = new _0xde08e9.Points(_0x1f2134, _0x35cd82);
    this.distantStars.frustumCulled = !1;
    this.camera.add(this.distantStars);
    this.scene.add(this.camera);
    let _0x29bff7 = () => {
      let _0x4a16a6 = Math.tan(_0xde08e9.MathUtils.degToRad(this.camera.fov / 2));
      this.distantSeeds.forEach((_0x4e5d7c, _0x574a4d) => _0x1f2134.attributes.position.setXYZ(_0x574a4d, _0x4e5d7c.x * _0x4e5d7c.depth * _0x4a16a6 * this.camera.aspect, _0x4e5d7c.y * _0x4e5d7c.depth * _0x4a16a6, -_0x4e5d7c.depth));
      _0x1f2134.attributes.position.needsUpdate = !0;
    };
    this.resizeDistantStars = _0x29bff7;
  }
  makeSnow() {
    const _0x342000 = {
      color: 16773856,
      transparent: !0,
      opacity: 0.5
    };
    let _0x3df805 = ot(18);
    let _0x31d5f5 = new _0xde08e9.SphereGeometry(1, 6, 4);
    let _0x53f77a = new _0xde08e9.MeshBasicMaterial(_0x342000);
    this.snow = new _0xde08e9.InstancedMesh(_0x31d5f5, _0x53f77a, 500);
    this.snowData = [];
    for (let _0x2598dd = 0; _0x2598dd < 500; _0x2598dd++) {
      let _0x1a9f1a = {
        x: (_0x3df805() - 0.5) * 32,
        y: (_0x3df805() - 0.5) * 23,
        z: (_0x3df805() - 0.5) * 18 - 4,
        size: 0.009 + _0x3df805() * 0.019,
        speed: 0.04 + _0x3df805() * 0.12
      };
      this.snowData.push(_0x1a9f1a);
    }
    this.snow.frustumCulled = !1;
    this.scene.add(this.snow);
  }
  makeGround() {
    const _0x15892a = {
      color: 7232052,
      transparent: !0,
      opacity: 0.4
    };
    let _0x357149 = new _0xde08e9.TorusGeometry(2.7, 0.008, 6, 160);
    let _0x28a0a4 = new _0xde08e9.MeshBasicMaterial(_0x15892a);
    this.ground = new _0xde08e9.Mesh(_0x357149, _0x28a0a4);
    this.ground.rotation.x = Math.PI / 2;
    this.ground.position.y = vt;
    this.scene.add(this.ground);
  }
  makeForegroundStars() {
    let _0x2c7fe7 = ot(271);
    let _0x11cca6 = 12;
    const _0x10dee9 = {
      length: _0x11cca6
    };
    this.foregroundSeeds = Array.from(_0x10dee9, () => ({
      phase: _0x2c7fe7(),
      y: (_0x2c7fe7() - 0.5) * 1.85,
      depth: 2.8 + _0x2c7fe7() * 2.2,
      speed: 0.8 + _0x2c7fe7() * 0.4
    }));
    let _0x53a8b0 = new _0xde08e9.BufferGeometry();
    _0x53a8b0.setAttribute("position", new _0xde08e9.BufferAttribute(new Float32Array(_0x11cca6 * 3), 3).setUsage(_0xde08e9.DynamicDrawUsage));
    _0x53a8b0.setAttribute("color", new _0xde08e9.BufferAttribute(new Float32Array(_0x11cca6 * 3), 3).setUsage(_0xde08e9.DynamicDrawUsage));
    let _0x4ab457 = new _0xde08e9.PointsMaterial({
      size: 0.26,
      vertexColors: !0,
      transparent: !0,
      opacity: 0.2,
      depthWrite: !1,
      blending: _0xde08e9.AdditiveBlending
    });
    _0x4ab457.onBeforeCompile = _0x3fd137 => {
      _0x3fd137.fragmentShader = _0x3fd137.fragmentShader.replace("#include <alphatest_fragment>", "\n    vec2 delta = gl_PointCoord - .5;\n    float falloff = exp(-dot(delta,delta) * 19.) * (1. - smoothstep(.32,.5,length(delta)));\n    diffuseColor.a *= falloff;\n    #include <alphatest_fragment>");
    };
    this.foregroundStars = new _0xde08e9.Points(_0x53a8b0, _0x4ab457);
    this.foregroundStars.frustumCulled = !1;
    this.foregroundTravel = 0;
    this.camera.add(this.foregroundStars);
  }
  updateForegroundStars(_0x5bd305) {
    this.foregroundStars.visible = this.lighting.foreground;
    if (!this.foregroundStars.visible) {
      return;
    }
    this.foregroundTravel += this.reduced ? 0 : _0x5bd305 * (0.021 + this.dive * 0.083);
    let {
      position: _0x4d0f48,
      color: _0x4585a5
    } = this.foregroundStars.geometry.attributes;
    let _0xf8f6c3 = Math.tan(_0xde08e9.MathUtils.degToRad(this.camera.fov / 2));
    this.foregroundStars.material.opacity = 0.13 + this.dive * 0.29 + this.cloudLight * 0.08;
    this.foregroundSeeds.forEach(({
      phase: _0x1f1299,
      y: _0x36a341,
      depth: _0x43af15,
      speed: _0x1dc802
    }, _0x24833c) => {
      let _0x208ff5 = (_0x1f1299 + this.foregroundTravel * _0x1dc802) % 1;
      let _0x15d0bd = _0x208ff5 * 2.4 - 1.2;
      let _0x137a9d = Math.sin(_0x208ff5 * Math.PI) ** 2 * (_0x24833c % 4 === 0 ? 1 : 0.32);
      _0x4d0f48.setXYZ(_0x24833c, _0x15d0bd * _0x43af15 * _0xf8f6c3 * this.camera.aspect, (_0x36a341 + Math.sin(_0x208ff5 * 5 + _0x24833c) * 0.11) * _0x43af15 * _0xf8f6c3, -_0x43af15);
      _0x4585a5.setXYZ(_0x24833c, _0x137a9d, _0x137a9d * 0.86, _0x137a9d * (_0x24833c % 3 === 0 ? 0.72 : 0.5));
    });
    _0x4d0f48.needsUpdate = !0;
    _0x4585a5.needsUpdate = !0;
  }
  makeTreeDetails() {
    let _0x18397a = new _0xde08e9.ShaderMaterial({
      uniforms: {
        opacity: {
          value: 0
        }
      },
      transparent: !0,
      depthWrite: !1,
      blending: _0xde08e9.AdditiveBlending,
      vertexShader: "varying vec2 vFloorUv;\n    void main(){vFloorUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "uniform float opacity;varying vec2 vFloorUv;\n    void main(){\n     vec2 p=(vFloorUv-.5)*2.;\n     float radius=length(p);\n     float soft=(1.-smoothstep(.06,.98,radius))*exp(-radius*radius*2.);\n     vec3 tint=mix(vec3(.36,.20,.10),vec3(.10,.15,.20),clamp(radius,0.,1.));\n     gl_FragColor=vec4(tint,soft*opacity);\n    }"
    });
    this.glassFloor = new _0xde08e9.Mesh(new _0xde08e9.PlaneGeometry(9, 7), _0x18397a);
    this.glassFloor.rotation.x = -Math.PI / 2;
    this.scene.add(this.glassFloor);
    let _0x2e750c = this.particles.flatMap((_0x17d70e, _0x4a4c43) => _0x4a4c43 % 3 === 0 && _0x17d70e.tree[1] < 1.1 ? [_0x4a4c43] : []);
    this.reflectionIds = _0x2e750c;
    let _0x34315d = new _0xde08e9.BufferGeometry();
    _0x34315d.setAttribute("position", new _0xde08e9.BufferAttribute(new Float32Array(_0x2e750c.length * 3), 3));
    _0x34315d.setAttribute("color", new _0xde08e9.BufferAttribute(new Float32Array(_0x2e750c.length * 3), 3));
    _0x2e750c.forEach((_0x122026, _0x137ccc) => {
      let _0x74c329 = this.particles[_0x122026];
      let _0x3308e1 = _0x74c329.tree[1] - vt;
      _0x34315d.attributes.position.setXYZ(_0x137ccc, _0x74c329.tree[0] * 1.06, vt - _0x3308e1 * 0.37, _0x74c329.tree[2]);
    });
    let _0x2aea31 = new _0xde08e9.PointsMaterial({
      size: 0.19,
      vertexColors: !0,
      transparent: !0,
      opacity: 0,
      depthWrite: !1,
      blending: _0xde08e9.AdditiveBlending
    });
    _0x2aea31.onBeforeCompile = _0x39d36b => {
      _0x39d36b.fragmentShader = _0x39d36b.fragmentShader.replace("#include <alphatest_fragment>", "\n    vec2 blur = (gl_PointCoord - .5) * vec2(2.,4.);\n    diffuseColor.a *= exp(-dot(blur,blur) * 3.) * (1. - smoothstep(.65,1.,length(blur)));\n    #include <alphatest_fragment>");
    };
    this.reflection = new _0xde08e9.Points(_0x34315d, _0x2aea31);
    this.group.add(this.reflection);
    this.updateReflectionColors();
    let _0x3a6de7 = this.particles.flatMap((_0x2ea530, _0x353837) => _0x2ea530.ribbon ? [_0x353837] : []);
    let _0x21ffb4 = ot(429);
    this.crystalIds = Array.from({
      length: 14
    }, (_0x4eacde, _0x4f3503) => {
      let _0x62d686 = -2.75 + _0x4f3503 * 0.39;
      let _0x45bfc7 = _0x3a6de7.filter(_0x36818b => Math.abs(this.particles[_0x36818b].tree[1] - _0x62d686) < 0.18);
      return _0x45bfc7[Math.floor(_0x21ffb4() * _0x45bfc7.length)];
    }).filter(_0x42d168 => _0x42d168 !== undefined);
    let _0x57b50a = new _0xde08e9.MeshPhysicalMaterial({
      metalness: 0.44,
      roughness: 0.23,
      clearcoat: 1,
      clearcoatRoughness: 0.15
    });
    this.crystals = new _0xde08e9.InstancedMesh(new _0xde08e9.OctahedronGeometry(1), _0x57b50a, this.crystalIds.length);
    this.crystals.instanceMatrix.setUsage(_0xde08e9.DynamicDrawUsage);
    this.crystals.frustumCulled = !1;
    this.crystalIds.forEach((_0x64249c, _0x6e40c8) => this.crystals.setColorAt(_0x6e40c8, new _0xde08e9.Color(_0x6e40c8 % 2 === 0 ? 11066623 : 16767128)));
    this.group.add(this.crystals);
    this.decorations = Xe();
    this.group.add(this.decorations.group);
    this.wreathFoliage = Ye();
    this.group.add(this.wreathFoliage);
  }
  updateReflectionColors() {
    let _0x739d02 = this.reflection.geometry.attributes.color;
    let _0x2e5ea1 = new _0xde08e9.Color();
    this.reflectionIds.forEach((_0x24acc3, _0x537de2) => {
      let _0x3c5ae7 = this.particles[_0x24acc3];
      let _0x58c471 = _0x3c5ae7.tree[1] - vt;
      let _0x2d4478 = Math.max(0, 1 - _0x58c471 / 4.9) ** 2;
      _0x2e5ea1.setHex(this.theme.treePalette[_0x3c5ae7.treeTint][0]).multiplyScalar(_0x2d4478);
      _0x739d02.setXYZ(_0x537de2, _0x2e5ea1.r, _0x2e5ea1.g, _0x2e5ea1.b);
    });
    _0x739d02.needsUpdate = !0;
  }
  movePalm(_0xd52af3, _0x4c497d) {
    if (!_0xd52af3 || !this.palmCloud) {
      this.panAnchor = null;
      return;
    }
    let _0x270d39 = this.panAnchor;
    if (_0x270d39 && _0x4c497d - _0x270d39.time < 300) {
      let _0x93b200 = _0x270d39.x - _0xd52af3.x;
      let _0x419bdc = _0x270d39.y - _0xd52af3.y;
      if (Math.hypot(_0x93b200, _0x419bdc) < 0.006) {
        _0x270d39.time = _0x4c497d;
        return;
      }
      this.panTarget.x = _0xde08e9.MathUtils.clamp(this.panTarget.x + _0x93b200 * 1.15, -0.38, 0.38);
      this.panTarget.y = _0xde08e9.MathUtils.clamp(this.panTarget.y + _0x419bdc * 1.15, -0.38, 0.38);
    }
    const _0x219f33 = {
      x: _0xd52af3.x,
      y: _0xd52af3.y,
      time: _0x4c497d
    };
    this.panAnchor = _0x219f33;
  }
  updatePalmOffset(_0x4b1b6d) {
    if (!this.palmCloud) {
      this.panTarget.set(0, 0);
    }
    this.panOffset.lerp(this.panTarget, 1 - Math.exp(_0x4b1b6d * -12));
    let _0x496eb8 = this.camera.position.distanceTo(this.controls.target) * 2 * Math.tan(_0xde08e9.MathUtils.degToRad(this.camera.fov / 2));
    this.group.position.set(this.panOffset.x * _0x496eb8 * this.camera.aspect, this.panOffset.y * _0x496eb8, 0).applyQuaternion(this.camera.quaternion);
  }
  updateTreeDetails(_0x8185a4, _0x1c24f2) {
    let _0x138ca1 = $o * this.treeLight;
    this.updatePalmOffset(_0x8185a4);
    this.group.position.y += _0x138ca1 + this.wreathLight * 0.58;
    this.ground.position.y = vt + _0x138ca1;
    this.ground.material.opacity = (1 - this.wreathLight) * 0.35;
    this.glassFloor.position.y = vt + _0x138ca1 - 0.025;
    let _0x3c9619 = this.shape === "tree" && !this.transition ? 1 : 0;
    this.detailsFade += (_0x3c9619 - this.detailsFade) * (1 - Math.exp(-_0x8185a4 * 4));
    let _0x1844ff = this.detailsFade > 0.01;
    this.glassFloor.visible = this.reflection.visible = _0x1844ff && this.lighting.reflection;
    this.crystals.visible = _0x1844ff && this.lighting.crystals;
    let _0x4064bd = this.wreathLight;
    this.wreathFoliage.visible = _0x4064bd > 0.01;
    if (this.wreathFoliage.visible) {
      for (let _0x380045 of this.wreathFoliage.children) {
        _0x380045.material.opacity = _0x4064bd;
      }
    }
    this.decorations.group.visible = (_0x1844ff || this.wreathFoliage.visible) && this.lighting.decorations;
    this.decorations.material.opacity = Math.min(1, this.detailsFade + _0x4064bd);
    if (this.decorations.group.visible) {
      for (let _0x20247b of this.decorations.group.children) {
        if (!_0x20247b.visible) {
          continue;
        }
        let {
          treePose: _0x408210,
          wreathPose: _0x18111b
        } = _0x20247b.userData;
        _0x20247b.position.lerpVectors(_0x408210.position, _0x18111b.position, _0x4064bd);
        _0x20247b.quaternion.slerpQuaternions(_0x408210.rotation, _0x18111b.rotation, _0x4064bd);
        _0x20247b.scale.setScalar(_0xde08e9.MathUtils.lerp(_0x408210.size, _0x18111b.size, _0x4064bd));
      }
    }
    if (!_0x1844ff || (this.glassFloor.material.uniforms.opacity.value = this.detailsFade * 0.26, this.reflection.material.opacity = this.detailsFade * 0.54, !this.crystals.visible)) {
      return;
    }
    let _0x135be7 = this.reduced ? 0 : _0x1c24f2;
    this.crystalIds.forEach((_0x3b4414, _0x339f95) => {
      let _0x263194 = this.particles[_0x3b4414].phase;
      this.dummy.position.fromArray(this.particles[_0x3b4414].tree);
      this.dummy.position.x *= 1.035;
      this.dummy.position.z *= 1.035;
      this.dummy.rotation.set(0.2 + _0x263194 * 0.25, _0x263194 + _0x135be7 * 0.15, _0x263194 * 0.4);
      let _0x5cc441 = (0.088 + _0x339f95 % 3 * 0.021) * this.detailsFade;
      this.dummy.scale.set(_0x5cc441, _0x5cc441 * 1.44, _0x5cc441);
      this.dummy.updateMatrix();
      this.crystals.setMatrixAt(_0x339f95, this.dummy.matrix);
    });
    this.crystals.instanceMatrix.needsUpdate = !0;
  }
  makeTreeGlints() {
    this.glintIds = this.particles.flatMap((_0xd4e8fc, _0x56fd9a) => _0xd4e8fc.color !== "bright" && _0x56fd9a % 29 === 0 ? [_0x56fd9a] : []);
    let _0x51047a = new _0xde08e9.BufferGeometry();
    for (let _0x67ae4a of ["position", "color"]) {
      _0x51047a.setAttribute(_0x67ae4a, new _0xde08e9.BufferAttribute(new Float32Array(this.glintIds.length * 3), 3).setUsage(_0xde08e9.DynamicDrawUsage));
    }
    let _0x2d4de4 = this.dust.material.clone();
    _0x2d4de4.size = 0.56;
    _0x2d4de4.opacity = 1;
    _0x2d4de4.onBeforeCompile = _0x34dc40 => {
      _0x34dc40.fragmentShader = _0x34dc40.fragmentShader.replace("#include <alphatest_fragment>", "\n    vec2 d = abs(gl_PointCoord - .5) * 2.;\n    float radius = length(d);\n    float rays = exp(-min(d.x,d.y) * 26. - max(d.x,d.y) * 3.5);\n    float halo = exp(-radius * radius * 8.) * .32;\n    diffuseColor.a *= (rays + halo) * (1. - smoothstep(.64,1.,radius));\n    #include <alphatest_fragment>");
    };
    this.treeGlints = new _0xde08e9.Points(_0x51047a, _0x2d4de4);
    this.treeGlints.frustumCulled = !1;
    this.group.add(this.treeGlints);
  }
  updateTreeGlints(_0x1445f) {
    this.treeGlints.visible = this.treeLight > 0.01;
    if (!this.treeGlints.visible) {
      return;
    }
    let {
      position: _0x2592b5,
      color: _0x16a036
    } = this.treeGlints.geometry.attributes;
    this.glintIds.forEach((_0x38c75a, _0x5b0227) => {
      let {
        phase: _0x1f2114,
        treeTint: _0x302558
      } = this.particles[_0x38c75a];
      let _0x393d8b = this.positions[_0x38c75a];
      let _0x24a398 = (0.025 + (this.reduced ? 0.2 : Math.pow(0.5 + Math.sin(_0x1445f * (0.65 + _0x1f2114 * 0.07) + _0x1f2114 * 3) * 0.5, 4)) * 0.72 * this.lighting.twinkle / 100) * this.treeLight;
      let _0x1a5e20 = _0x302558 === "ice" || _0x302558 === "jade";
      _0x2592b5.setXYZ(_0x5b0227, _0x393d8b.x, _0x393d8b.y, _0x393d8b.z);
      _0x16a036.setXYZ(_0x5b0227, _0x24a398 * (_0x1a5e20 ? 0.82 : 0.98), _0x24a398 * (_0x1a5e20 ? 0.9 : 0.88), _0x24a398 * (_0x1a5e20 ? 1.0 : 0.72));
    });
    _0x2592b5.needsUpdate = !0;
    _0x16a036.needsUpdate = !0;
  }
  photoRipple(_0x538b1b) {
    let _0x4a8eaa = this.photos[_0x538b1b];
    if (_0x4a8eaa && !this.reduced) {
      this.photoPulse = {
        center: _0x4a8eaa.group.position.clone(),
        elapsed: 0
      };
    }
  }
  setShape(_0x10a00f, _0xada5b5) {
    if (!Be.includes(_0x10a00f)) {
      return;
    }
    let _0x4a4552 = _0xada5b5 === !0;
    this.panAnchor = null;
    this.palmCloud = _0x10a00f === "cloud" && _0xada5b5 === "openPalm";
    let _0x3455cf = this.shape !== _0x10a00f;
    let _0x37b00d = this.shape === "cloud" ? this.spread : 0;
    if (_0x4a4552) {
      this.transition = _0x10a00f === "tree" && !this.reduced ? {
        kind: "gather",
        elapsed: 0
      } : null;
    } else {
      this.transition = !this.reduced && (_0x3455cf || this.palmCloud) && (_0x10a00f === "tree" || _0x10a00f === "cloud") ? {
        kind: _0x10a00f === "tree" ? "spiral" : this.palmCloud ? "palmScatter" : "scatter",
        elapsed: 0,
        starts: this.positions.map(_0x4b2cef => _0x4b2cef.toArray()),
        origin: [0, 0, 0]
      } : null;
    }
    this.treeGlow = 0;
    this.shape = _0x10a00f;
    this.immersive = _0x4a4552 && _0x10a00f === "cloud";
    this.edgeHeld = !1;
    this.spread = this.immersive ? _0x37b00d : 1;
    this.spreadTarget = this.spread;
    if (_0x3455cf && _0x10a00f === "tree" && this.reduced) {
      this.onSettle?.("tree");
    }
  }
  setQuality(_0x15f8df) {
    this.low = _0x15f8df;
    this.bloom.enabled = !_0x15f8df;
    this.renderer.setPixelRatio(_0x15f8df ? 1 : Math.min(devicePixelRatio, 1.5));
    this.resize();
  }
  addPhoto({
    url: _0x157ea1,
    title: _0x5b7e0f,
    texture: _0x5b7896
  }) {
    let _0x59ffd2 = this.photos.length;
    let _0x26b3a1 = new _0xde08e9.Group();
    let _0x17d5ca = new _0xde08e9.Mesh(new _0xde08e9.SphereGeometry(0.28, 24, 16), new _0xde08e9.MeshStandardMaterial({
      color: 14399341,
      metalness: 0.9,
      roughness: 0.18
    }));
    _0x26b3a1.add(_0x17d5ca);
    let _0x511525 = new _0xde08e9.Mesh(new _0xde08e9.CircleGeometry(0.225, 40), new _0xde08e9.MeshBasicMaterial({
      map: _0x5b7896,
      side: _0xde08e9.DoubleSide,
      toneMapped: !1
    }));
    _0x511525.position.z = 0.29;
    _0x26b3a1.add(_0x511525);
    let _0x51c6c9 = new _0xde08e9.Mesh(new _0xde08e9.TorusGeometry(0.3, 0.014, 8, 48), new _0xde08e9.MeshStandardMaterial({
      color: 15912061,
      emissive: 13012535,
      emissiveIntensity: 0.75,
      metalness: 0.8,
      roughness: 0.2
    }));
    _0x51c6c9.position.z = 0.09;
    _0x26b3a1.add(_0x51c6c9);
    let _0x3b2ddf = new _0xde08e9.MeshBasicMaterial({
      color: 15319947,
      transparent: !0,
      opacity: 0.8,
      depthWrite: !1,
      side: _0xde08e9.DoubleSide
    });
    let _0x36e946 = new _0xde08e9.Mesh(this.sphere, _0x3b2ddf);
    let _0x3e5561 = new _0xde08e9.Vector3(...this.photoTarget(_0x59ffd2));
    _0x26b3a1.position.copy(_0x3e5561);
    _0x36e946.position.copy(_0x3e5561);
    _0x36e946.scale.setScalar(0.058);
    _0x36e946.visible = !1;
    this.group.add(_0x26b3a1, _0x36e946);
    let _0x42aa19 = new _0xde08e9.Color($e(_0x5b7896.image));
    const _0x3df49b = {
      group: _0x26b3a1,
      ball: _0x17d5ca,
      image: _0x511525,
      halo: _0x51c6c9,
      socket: _0x36e946,
      away: !1,
      returnGlow: 0,
      url: _0x157ea1,
      title: _0x5b7e0f,
      texture: _0x5b7896,
      index: _0x59ffd2,
      accent: _0x42aa19
    };
    this.photos.push(_0x3df49b);
    return _0x59ffd2;
  }
  photoTarget(_0x254765) {
    let _0x1173c4 = Ze[_0x254765].position;
    if (this.shape === "tree") {
      return _0x1173c4;
    }
    let _0x1ec53e = _0x254765 * 2.3999 + Math.PI / 2;
    if (this.shape === "cloud") {
      return [Math.cos(_0x1ec53e) * 6.4, Math.sin(_0x1ec53e * 1.7) * 3.8, Math.sin(_0x1ec53e) * 4.3].map((_0x32ec38, _0xb1f5bd) => _0x1173c4[_0xb1f5bd] + (_0x32ec38 - _0x1173c4[_0xb1f5bd]) * this.spread);
    }
    if (this.shape === "ring") {
      let _0x28a2b5 = Math.PI / 2 + _0xde08e9.MathUtils.degToRad(25 + _0x254765 * 8 % 21 * 15.5);
      return [Math.cos(_0x28a2b5) * 2.82, Math.sin(_0x28a2b5) * 2.82, 0.45];
    }
    return [Math.sin(_0x1ec53e) ** 3 * 3.7, (Math.cos(_0x1ec53e) * 13 - Math.cos(_0x1ec53e * 2) * 5 - Math.cos(_0x1ec53e * 3) * 2 - Math.cos(_0x1ec53e * 4)) * 0.23 + 0.4, 0.7];
  }
  get visiblePhotoCount() {
    return Math.min(this.photos.length, this.lighting.photoCount);
  }
  clearPhotos() {
    for (let _0x41c6e6 of this.photos) {
      this.group.remove(_0x41c6e6.group, _0x41c6e6.socket);
      _0x41c6e6.group.traverse(_0x38a2fc => {
        _0x38a2fc.geometry?.dispose();
        if (_0x38a2fc.material) {
          _0x38a2fc.material.dispose();
        }
      });
      _0x41c6e6.socket.material.dispose();
      _0x41c6e6.texture.dispose();
    }
    this.photos = [];
    this.hovered = -1;
    this.selected = -1;
  }
  updatePhoto(_0x3dfe08, _0x56ee5d, _0xe9ddb, _0x328b20) {
    if (_0x3dfe08.index >= this.visiblePhotoCount) {
      _0x3dfe08.group.visible = !1;
      _0x3dfe08.socket.visible = !1;
      _0x3dfe08.away = !1;
      _0x3dfe08.returnGlow = 0;
      return;
    }
    let _0x1e305a = _0x3dfe08.index === this.hovered;
    let _0x54953d = new _0xde08e9.Vector3(...this.photoTarget(_0x3dfe08.index));
    _0x3dfe08.group.position.lerp(_0x54953d, _0x328b20);
    _0x3dfe08.group.quaternion.copy(this.group.quaternion).invert().multiply(this.camera.quaternion);
    let _0xb81b4e = _0xde08e9.MathUtils.smoothstep(this.visiblePhotoCount, 7, 21);
    let _0x5cfe22 = Ze[_0x3dfe08.index].scale * (1 - _0xb81b4e * 0.26);
    let _0x16e789 = (_0x1e305a ? 1.3 : 1) * _0xde08e9.MathUtils.lerp(1, _0x5cfe22, this.treeLight ?? 1) * (1 - (this.wreathLight ?? 0) * (0.12 + _0xb81b4e * 0.18));
    _0x3dfe08.group.scale.lerp(new _0xde08e9.Vector3(_0x16e789, _0x16e789, _0x16e789), _0x328b20);
    let _0x162516 = this.selected === _0x3dfe08.index;
    let _0x276ab9 = this.lighting.photoLight;
    if (_0x3dfe08.away && !_0x162516) {
      if (_0x276ab9 && !this.reduced) {
        _0x3dfe08.returnGlow = 0.85;
      }
      this.onSettle?.("photo");
    }
    _0x3dfe08.away = _0x162516;
    _0x3dfe08.returnGlow = _0x162516 || !_0x276ab9 ? 0 : Math.max(0, _0x3dfe08.returnGlow - _0x56ee5d);
    let _0x402efd = Math.sin(Math.PI * _0x3dfe08.returnGlow / 0.85) ** 2;
    _0x3dfe08.group.visible = !_0x162516;
    _0x3dfe08.socket.visible = _0x162516 && _0x276ab9;
    if (_0x3dfe08.socket.visible) {
      _0x3dfe08.socket.position.copy(_0x3dfe08.group.position);
      _0x3dfe08.socket.quaternion.copy(_0x3dfe08.group.quaternion);
    }
    _0x3dfe08.halo.material.emissiveIntensity = 0.75 + _0x402efd * 0.85;
  }
  updatePhotoTint(_0x4d2a4f) {
    let {
      uPhotoCenter: _0x5b6ab3,
      uPhotoColor: _0xec6245,
      uPhotoStrength: _0x341e3b
    } = this.photoTint;
    let _0x43901d = this.lighting.photoLight && this.shape === "tree" ? this.photos[this.selected] : null;
    let _0x4d9ac6 = 1 - Math.exp(-_0x4d2a4f * 3.4);
    if (_0x43901d && _0x341e3b.value < 0.01) {
      _0x5b6ab3.value.copy(_0x43901d.group.position);
      _0xec6245.value.copy(_0x43901d.accent);
    } else if (_0x43901d) {
      _0x5b6ab3.value.lerp(_0x43901d.group.position, _0x4d9ac6);
      _0xec6245.value.lerp(_0x43901d.accent, _0x4d9ac6);
    }
    _0x341e3b.value += ((_0x43901d ? 1 : 0) - _0x341e3b.value) * _0x4d9ac6;
  }
  screenPhoto(_0x21971f) {
    let _0x5c47bc = this.photos[_0x21971f];
    if (!_0x5c47bc) {
      return null;
    }
    let _0x140e86 = new _0xde08e9.Vector3();
    _0x5c47bc.group.getWorldPosition(_0x140e86);
    _0x140e86.project(this.camera);
    return {
      x: (_0x140e86.x * 0.5 + 0.5) * innerWidth,
      y: (_0x140e86.y * -0.5 + 0.5) * innerHeight,
      z: _0x140e86.z
    };
  }
  pick(_0x1200aa, _0x43b749) {
    let _0x1d64b1 = -1;
    let _0x29cc06 = 58;
    this.group.updateMatrixWorld(!0);
    for (let _0x127699 = 0; _0x127699 < this.visiblePhotoCount; _0x127699++) {
      let _0x585e7c = this.photos[_0x127699];
      if (!_0x585e7c.group.visible) {
        continue;
      }
      let _0x6ef61c = this.screenPhoto(_0x585e7c.index);
      if (!_0x6ef61c || _0x6ef61c.z < 0 || _0x6ef61c.z > 1) {
        continue;
      }
      let _0x42ec20 = Math.hypot(_0x6ef61c.x - _0x1200aa, _0x6ef61c.y - _0x43b749);
      if (_0x42ec20 < _0x29cc06 && _0x42ec20 <= (_0x6ef61c.radius ?? _0x29cc06)) {
        _0x29cc06 = _0x42ec20;
        _0x1d64b1 = _0x585e7c.index;
      }
    }
    this.hovered = _0x1d64b1;
    return _0x1d64b1;
  }
  animate(_0x4dbfd7) {
    let _0x4a2483 = (_0x4dbfd7 - (this.last || _0x4dbfd7)) / 1000;
    let _0x13daa9 = Math.min(0.05, _0x4a2483);
    this.last = _0x4dbfd7;
    let _0x4fa599 = _0x4dbfd7 / 1000;
    let _0x207f4b = 1 - Math.exp(-_0x13daa9 * 3.2);
    let _0x183082 = this.edgeHeld ? 0.32 : 1;
    this.drift += (_0x183082 - this.drift) * (1 - Math.exp(-_0x13daa9 * 3));
    if (Math.abs(_0x183082 - this.drift) < 0.001) {
      this.drift = _0x183082;
    }
    let _0x33a1dd = _0x13daa9 * this.drift;
    if (!this.reduced) {
      this.cloudTime += _0x33a1dd;
    }
    let _0xaf8905 = this.shape === "heart" || this.shape === "ring";
    if (_0xaf8905) {
      let _0x1d8042 = Math.atan2(this.camera.position.x - this.controls.target.x, this.camera.position.z - this.controls.target.z) - this.group.rotation.y;
      this.group.rotation.y += Math.atan2(Math.sin(_0x1d8042), Math.cos(_0x1d8042)) * (1 - Math.exp(-_0x13daa9 * 3));
    } else {
      this.group.rotation.y += this.spin * _0x33a1dd;
    }
    this.spin *= Math.exp(-_0x13daa9 * (this.edgeHeld ? 2 : 1.15));
    if (this.autoRotate && !_0xaf8905) {
      this.group.rotation.y += _0x33a1dd * (this.selected >= 0 ? 0.024 : 0.075);
    }
    this.spread += (this.spreadTarget - this.spread) * (1 - Math.exp(-_0x13daa9 * 9));
    let _0x30741f = this.immersive && this.shape === "cloud" && !this.reduced ? this.spread : 0;
    let _0x3feafd = this.dive + (_0x30741f - this.dive) * (1 - Math.exp(-_0x13daa9 * 1.8));
    let _0x38c225 = this.camera.position.distanceTo(this.controls.target);
    let _0x32ef7d = ze(_0x38c225, this.diveOffset, _0x3feafd, this.controls.minDistance, this.controls.maxDistance);
    this.camera.position.sub(this.controls.target).setLength(_0x32ef7d.distance).add(this.controls.target);
    this.diveOffset = _0x32ef7d.offset;
    this.dive = _0x3feafd;
    this.dust.rotation.y += _0x33a1dd * (0.012 + this.spin * 0.18);
    this.controls.update();
    if (this.transition) {
      this.transition.elapsed += _0x13daa9;
      let _0x3452c5 = this.transition.kind === "gather";
      if (this.transition.elapsed > (_0x3452c5 ? 1 : this.transition.kind === "palmScatter" ? 1.9 : 2.5)) {
        if (_0x3452c5 || this.transition.kind === "spiral") {
          this.treeGlow = 2.3;
          this.onSettle?.("tree");
        }
        this.transition = null;
      }
    }
    this.treeGlow = Math.max(0, (this.treeGlow || 0) - _0x13daa9);
    if (this.photoPulse) {
      this.photoPulse.elapsed += _0x13daa9;
      if (this.photoPulse.elapsed > 1.2) {
        this.photoPulse = null;
      }
    }
    let _0x276ad9 = this.shape === "tree" ? 1 : this.immersive ? 1 - this.spread : 0;
    this.treeLight += (_0x276ad9 - this.treeLight) * (1 - Math.exp(-_0x13daa9 * 4));
    this.wreathLight += ((this.shape === "ring" ? 1 : 0) - this.wreathLight) * (1 - Math.exp(-_0x13daa9 * 3.2));
    this.heartLight += ((this.shape === "heart" ? 0.8 : 0) - this.heartLight) * (1 - Math.exp(-_0x13daa9 * 3.2));
    let _0x311843 = this.transition?.kind === "scatter" ? _0xde08e9.MathUtils.smoothstep(this.transition.elapsed, 0.12, 2.3) : 1;
    let _0x1666a1 = this.shape === "cloud" ? this.spread * _0x311843 : 0;
    this.cloudLight += (_0x1666a1 - this.cloudLight) * (1 - Math.exp(-_0x13daa9 * 4));
    this.scene.background.copy(this.theme.pineBackground).lerp(this.theme.cloudBackground, this.cloudLight);
    this.scene.fog.color.copy(this.scene.background);
    let _0x398589 = this.cloudLight * this.lighting.cloudBrightness / 100;
    this.dust.material.opacity = Math.min(1, 0.28 + this.dive * 0.48 + _0x398589 * 0.32);
    this.dust.material.size = 0.035 + _0x398589 * 0.014;
    this.distantStars.material.opacity = Math.min(1, 0.3 + _0x398589 * 0.56);
    this.distantStars.material.size = 0.085 + _0x398589 * 0.015;
    this.bloom.strength = (0.24 - this.treeLight * 0.06 + _0x398589 * 0.065) * this.lighting.glow / 100;
    let _0x479b18 = 1 + (this.lighting.treeBrightness / 100 - 1) * this.treeLight + (this.lighting.cloudBrightness / 100 - 1) * this.cloudLight;
    let _0x4d68f7 = this.shape === "cloud" ? 1 - this.spread * 0.3 + _0x398589 * 0.34 : 1;
    let _0x76c1d8 = Math.max(this.treeLight, this.cloudLight * 0.9);
    let _0x3be1bf = this.lighting.twinkle / 100;
    this.updateTreeDetails(_0x13daa9, _0x4fa599);
    let _0x1152f3 = -4.6 + _0x4fa599 % 7.8 * 2.15;
    let _0x27dc21 = 4.9 - (1 - this.treeGlow / 2.3) * 9.2;
    let _0x2dafa4 = this.transition?.kind === "gather";
    let _0x37d10f = _0x2dafa4 || this.immersive ? 1 - Math.exp(-_0x13daa9 * 8) : _0x207f4b;
    let _0x2492e5 = _0x2dafa4 ? _0x13daa9 * 1.6 * Math.exp(this.transition.elapsed * -4) : 0;
    let _0x43822f = Math.cos(_0x2492e5);
    let _0x16c7a3 = Math.sin(_0x2492e5);
    let _0x419b08 = [0, 0, 0];
    let _0x74cc64 = (this.immersive || this.palmCloud) && !this.reduced ? this.spread * 0.28 : 0;
    let _0x4130d1 = this.palmCloud ? 1.45 : 1;
    let _0x40aa35 = Ge(this.camera.aspect) * _0x4130d1 - 1;
    let _0x146d14 = this.group.quaternion.clone().invert().multiply(this.camera.quaternion);
    let _0x52bb25 = new _0xde08e9.Vector3(1, 0, 0).applyQuaternion(_0x146d14).toArray();
    let _0xec6cc4 = new _0xde08e9.Vector3(0, 1, 0).applyQuaternion(_0x146d14).toArray();
    for (let {
      mesh: _0x241eb2,
      ids: _0x38e517,
      baseColor: _0x23c802,
      treeColor: _0x381d96,
      cloudColor: _0x5a0946,
      wreathColor: _0x4b3ca5,
      heartColor: _0xHeartC
    } of this.batches) {
      _0x241eb2.material.color.copy(_0x23c802).lerp(_0x381d96, this.treeLight).lerp(_0x5a0946, this.cloudLight).lerp(_0x4b3ca5, this.wreathLight).lerp(_0xHeartC, this.heartLight).multiplyScalar(_0x479b18);
      _0x38e517.forEach((_0x37c50e, _0x48fca2) => {
        let _0x161436 = this.particles[_0x37c50e];
        let _0x1e0012 = this.positions[_0x37c50e];
        let _0x3e0333 = _0x161436[this.shape];
        if (this.shape === "cloud") {
          let [_0x1f94b6, _0x3f804e, _0x23c1f0] = _0x161436.cloud;
          let _0x3c3152 = _0x40aa35 * (_0x1f94b6 * _0x52bb25[0] + _0x3f804e * _0x52bb25[1] + _0x23c1f0 * _0x52bb25[2]);
          let _0x3fcbc0 = (_0x4130d1 - 1) * (_0x1f94b6 * _0xec6cc4[0] + _0x3f804e * _0xec6cc4[1] + _0x23c1f0 * _0xec6cc4[2]);
          for (let _0x44bb5d = 0; _0x44bb5d < 3; _0x44bb5d++) {
            let _0x5cdcba = _0x161436.cloud[_0x44bb5d] + _0x52bb25[_0x44bb5d] * _0x3c3152 + _0xec6cc4[_0x44bb5d] * _0x3fcbc0;
            _0x419b08[_0x44bb5d] = _0x161436.tree[_0x44bb5d] + (_0x5cdcba - _0x161436.tree[_0x44bb5d]) * this.spread;
          }
          if (_0x74cc64) {
            let _0x3edbea = this.cloudTime * 0.65 + _0x161436.phase;
            _0x419b08[0] += _0x74cc64 * Math.sin(_0x3edbea + _0x3f804e * 0.12);
            _0x419b08[1] += _0x74cc64 * 0.65 * Math.cos(_0x3edbea + _0x1f94b6 * 0.09);
            _0x419b08[2] += _0x74cc64 * Math.sin(_0x3edbea + _0x23c1f0 * 0.13);
          }
          _0x3e0333 = _0x419b08;
        }
        if (_0x2dafa4) {
          let _0x3161eb = _0x1e0012.x - _0x3e0333[0];
          let _0x1c301b = _0x1e0012.z - _0x3e0333[2];
          _0x1e0012.x = _0x3e0333[0] + (_0x3161eb * _0x43822f - _0x1c301b * _0x16c7a3) * (1 - _0x37d10f);
          _0x1e0012.z = _0x3e0333[2] + (_0x3161eb * _0x16c7a3 + _0x1c301b * _0x43822f) * (1 - _0x37d10f);
          _0x1e0012.y += (_0x3e0333[1] - _0x1e0012.y) * _0x37d10f;
        } else if (this.transition) {
          _0x1e0012.fromArray(qe(this.transition.starts[_0x37c50e], _0x3e0333, this.transition.elapsed, this.transition.kind, this.transition.origin));
        } else {
          _0x1e0012.x += (_0x3e0333[0] - _0x1e0012.x) * _0x37d10f;
          _0x1e0012.y += (_0x3e0333[1] - _0x1e0012.y) * _0x37d10f;
          _0x1e0012.z += (_0x3e0333[2] - _0x1e0012.z) * _0x37d10f;
        }
        let _0x5740fe = this.treeGlow ? Math.exp(-(((_0x1e0012.y - _0x27dc21) / 0.68) ** 2)) * 0.64 : 0;
        let _0x16e385 = !this.reduced && _0x161436.ribbon ? this.treeLight * 0.26 * _0x3be1bf * Math.exp(-(((_0x1e0012.y - _0x1152f3) / 0.66) ** 2)) : 0;
        let _0x46f039 = 0;
        if (this.photoPulse) {
          let _0x552532 = _0x1e0012.distanceTo(this.photoPulse.center);
          _0x46f039 = Math.sin(_0x552532 * 5 - this.photoPulse.elapsed * 10) * Math.exp(-_0x552532 * 1.5) * (1 - this.photoPulse.elapsed / 1.2) * 0.12;
        }
        let _0x414e41 = this.reduced ? 0 : Math.sin(_0x4fa599 * 0.8 + _0x161436.phase) * 0.018 * (1 - this.treeLight * 0.75) * this.drift;
        let _0x252951 = 1;
        if (!this.reduced && _0x3be1bf > 0) {
          let _0xf722bf = 0.85 + Math.pow(Math.max(0, Math.sin(_0x4fa599 * 1.9 + _0x161436.phase)), 8) * 0.85;
          let _0x294fd9 = 1 + Math.sin(_0x4fa599 * 0.68 + _0x161436.phase) * 0.045;
          _0x252951 = 1 + (_0xde08e9.MathUtils.lerp(_0xf722bf, _0x294fd9, _0x76c1d8) - 1) * _0x3be1bf;
        }
        this.dummy.quaternion.copy(this.group.quaternion).invert().multiply(this.camera.quaternion);
        this.dummy.rotateZ(_0x161436.phase);
        this.dummy.position.set(_0x1e0012.x + _0x414e41 + _0x46f039, _0x1e0012.y + _0x414e41, _0x1e0012.z + _0x46f039);
        this.dummy.scale.setScalar(_0x161436.size * (1 + _0x5740fe + _0x16e385) * _0x4d68f7 * _0x252951);
        this.dummy.updateMatrix();
        _0x241eb2.setMatrixAt(_0x48fca2, this.dummy.matrix);
      });
      _0x241eb2.instanceMatrix.needsUpdate = !0;
    }
    for (let _0x134de8 of this.photos) {
      this.updatePhoto(_0x134de8, _0x13daa9, _0x4fa599, _0x207f4b);
    }
    this.updatePhotoTint(_0x13daa9);
    this.snowData.forEach((_0x314407, _0x181d9b) => {
      if (!this.reduced) {
        _0x314407.y -= _0x314407.speed * _0x33a1dd;
        if (_0x314407.y < -11) {
          _0x314407.y = 12;
        }
      }
      this.dummy.position.set(_0x314407.x, _0x314407.y, _0x314407.z);
      this.dummy.scale.setScalar(_0x314407.size);
      this.dummy.updateMatrix();
      this.snow.setMatrixAt(_0x181d9b, this.dummy.matrix);
    });
    this.snow.instanceMatrix.needsUpdate = !0;
    this.updateTreeGlints(_0x4fa599);
    this.updateForegroundStars(_0x33a1dd);
    this.composer.render();
  }
  dispose() {
    this.renderer.setAnimationLoop(null);
    removeEventListener("resize", this.resize);
    this.controls.dispose();
    this.clearPhotos();
    this.scene.traverse(_0x19fd3a => {
      _0x19fd3a.geometry?.dispose();
      if (_0x19fd3a.material) {
        _0x19fd3a.material.dispose();
      }
    });
    this.env.dispose();
    this.composer.dispose();
    this.renderer.dispose();
  }
};
var Qe = [{
  title: "圣诞快乐",
  color: "#183e32",
  symbol: "✦",
  lines: ["Merry", "Christmas"]
}, {
  title: "小小回忆",
  color: "#692d35",
  symbol: "♡",
  lines: ["Little", "Memories"]
}, {
  title: "冬日心愿",
  color: "#27354c",
  symbol: "❄",
  lines: ["Winter", "Wishes"]
}, {
  title: "平安夜",
  color: "#46334e",
  symbol: "☾",
  lines: ["Silent", "Night"]
}, {
  title: "圣诞颂歌",
  color: "#663e28",
  symbol: "♫",
  lines: ["Christmas", "Carols"]
}, {
  title: "北方星光",
  color: "#21464b",
  symbol: "✴",
  lines: ["Northern", "Star"]
}, {
  title: "冬日来信",
  color: "#593641",
  symbol: "✉",
  lines: ["Letters from", "December"]
}, {
  title: "雪夜灯火",
  color: "#674a30",
  symbol: "✧",
  lines: ["Winter", "Lights"]
}, {
  title: "雪地足迹",
  color: "#324c56",
  symbol: "❅",
  lines: ["Snowy", "Footsteps"]
}, {
  title: "金色钟声",
  color: "#725237",
  symbol: "♪",
  lines: ["Golden", "Bells"]
}, {
  title: "林间晨光",
  color: "#355541",
  symbol: "☼",
  lines: ["Forest", "Dawn"]
}, {
  title: "槲寄生之吻",
  color: "#48563c",
  symbol: "❦",
  lines: ["Under the", "Mistletoe"]
}, {
  title: "莓果花环",
  color: "#673845",
  symbol: "❀",
  lines: ["Berry", "Wreath"]
}, {
  title: "冰上圆舞曲",
  color: "#365164",
  symbol: "♬",
  lines: ["Skating", "Waltz"]
}, {
  title: "烛光晚餐",
  color: "#644035",
  symbol: "✷",
  lines: ["Candlelit", "Supper"]
}, {
  title: "雪绒花",
  color: "#4e5164",
  symbol: "✿",
  lines: ["Alpine", "Blossom"]
}, {
  title: "松枝剪影",
  color: "#294a40",
  symbol: "♧",
  lines: ["Pine", "Boughs"]
}, {
  title: "午夜心声",
  color: "#433a58",
  symbol: "♥",
  lines: ["Midnight", "Love"]
}, {
  title: "窗边霜花",
  color: "#395966",
  symbol: "❆",
  lines: ["Frosted", "Windows"]
}, {
  title: "星夜祝福",
  color: "#464363",
  symbol: "☆",
  lines: ["Starlit", "Blessings"]
}, {
  title: "新年初光",
  color: "#62482e",
  symbol: "☀",
  lines: ["New Year", "Sunrise"]
}];
function Je(_0x43a8f4, _0x51d40d) {
  let _0x13593c = document.createElement("canvas");
  _0x13593c.width = 800;
  _0x13593c.height = 1000;
  let _0xf46d4c = _0x13593c.getContext("2d");
  _0xf46d4c.fillStyle = _0x43a8f4.color;
  _0xf46d4c.fillRect(0, 0, _0x13593c.width, _0x13593c.height);
  let _0x4eba4f = _0x264c75 => (Math.sin(_0x264c75 * 78.23 + _0x51d40d * 29) * 43758.5 % 1 + 1) % 1;
  for (let _0x5576d2 = 0; _0x5576d2 < 110; _0x5576d2++) {
    _0xf46d4c.fillStyle = `rgba(250,229,174,${0.15 + _0x4eba4f(_0x5576d2 + 1) * 0.6})`;
    _0xf46d4c.beginPath();
    _0xf46d4c.arc(_0x4eba4f(_0x5576d2 + 2) * 800, _0x4eba4f(_0x5576d2 + 3) * 1000, 1 + _0x4eba4f(_0x5576d2 + 4) * 3, 0, Math.PI * 2);
    _0xf46d4c.fill();
  }
  _0xf46d4c.strokeStyle = "#ddc082";
  _0xf46d4c.lineWidth = 2;
  _0xf46d4c.strokeRect(35, 35, 730, 930);
  _0xf46d4c.fillStyle = "#ebce90";
  _0xf46d4c.textAlign = "center";
  _0xf46d4c.font = "30px Georgia";
  _0xf46d4c.fillText("A LITTLE CHRISTMAS MAGIC", 400, 180);
  _0xf46d4c.font = "100px Georgia, \"Segoe UI Symbol\", serif";
  _0xf46d4c.fillText(_0x43a8f4.symbol, 400, 465);
  _0xf46d4c.font = "50px Georgia";
  _0xf46d4c.fillText(_0x43a8f4.lines[0], 400, 610);
  _0xf46d4c.fillText(_0x43a8f4.lines[1], 400, 680);
  _0xf46d4c.font = "22px Microsoft YaHei";
  _0xf46d4c.fillText("示例卡片 · 可导入你的照片", 400, 875);
  return _0x13593c;
}
function fe(_0xdf3380) {
  let _0x5360ee = _0xdf3380.worldPoints;
  if (!_0x5360ee?.[0] || !_0x5360ee[5] || !_0x5360ee[17]) {
    return null;
  }
  let _0x558d41 = _0x5360ee[5];
  let _0x15bd3e = _0x5360ee[17];
  let _0xe3741e = _0x5360ee[0];
  let _0x1ad5a4 = _0x558d41.x - _0xe3741e.x;
  let _0x1d7816 = _0x558d41.y - _0xe3741e.y;
  let _0x17f0de = _0x558d41.z - _0xe3741e.z;
  let _0x42c653 = _0x15bd3e.x - _0xe3741e.x;
  let _0x32a11a = _0x15bd3e.y - _0xe3741e.y;
  let _0x27dacb = _0x15bd3e.z - _0xe3741e.z;
  let _0x142707 = _0x1d7816 * _0x27dacb - _0x17f0de * _0x32a11a;
  let _0x152b87 = _0x17f0de * _0x42c653 - _0x1ad5a4 * _0x27dacb;
  let _0x5265f6 = _0x1ad5a4 * _0x32a11a - _0x1d7816 * _0x42c653;
  let _0x46bc50 = (_0xdf3380.side === "右手" ? 1 : -1) / Math.max(0.000001, Math.hypot(_0x142707, _0x152b87, _0x5265f6));
  const _0x36f63c = {
    x: _0x142707 * _0x46bc50,
    y: _0x152b87 * _0x46bc50,
    z: _0x5265f6 * _0x46bc50
  };
  return _0x36f63c;
}
function Ko(_0x462af2, _0x1cf83e, _0x4d3282, _0xe01444, _0x453a4b) {
  if (!_0x4d3282 || !_0xe01444 || _0x462af2.gesture === "fist" || _0x1cf83e.gesture === "fist" || _0x4d3282.x * _0xe01444.x > -0.24 || _0x4d3282.x * _0xe01444.x + _0x4d3282.y * _0xe01444.y + _0x4d3282.z * _0xe01444.z > -0.32) {
    return !1;
  }
  let _0x1ac715 = _0x462af2.points;
  let _0x2e020d = _0x1cf83e.points;
  if (![0, 9, 12, 16].every(_0x484dd3 => _0x1ac715?.[_0x484dd3] && _0x2e020d?.[_0x484dd3])) {
    return !1;
  }
  let _0x7d21d5 = (_0x2c6d98, _0x61d947) => Math.hypot(_0x2c6d98.x - _0x61d947.x, (_0x2c6d98.y - _0x61d947.y) * _0x453a4b);
  let _0x18a732 = Math.min(_0x7d21d5(_0x1ac715[0], _0x1ac715[9]), _0x7d21d5(_0x2e020d[0], _0x2e020d[9]));
  if (_0x18a732 < 0.001) {
    return !1;
  }
  for (let _0x567e45 of [_0x1ac715, _0x2e020d]) {
    if ((_0x567e45[9].y - _0x567e45[12].y) * _0x453a4b < _0x18a732 * 0.45) {
      return !1;
    }
  }
  return _0x7d21d5(_0x1ac715[9], _0x2e020d[9]) < _0x18a732 * 0.8 && _0x7d21d5(_0x1ac715[12], _0x2e020d[12]) < _0x18a732 * 0.72 && _0x7d21d5(_0x1ac715[16], _0x2e020d[16]) < _0x18a732 * 0.8;
}
var xt = {
  point: "tree",
  two: "cloud",
  three: "ring",
  four: "heart"
};
function Qo(_0x5cad5c, _0x3a4207 = 1) {
  let _0x48f162 = _0x5cad5c.find(_0x4f0f1b => _0x4f0f1b.side === "右手");
  let _0x5e6c74 = _0x5cad5c.find(_0x147dfc => _0x147dfc.side === "左手");
  let _primary = _0x48f162 || _0x5cad5c[0];
  if (_0x5cad5c.length === 2 && _0x48f162 && _0x5e6c74) {
    let _0xa3ea59 = fe(_0x48f162);
    let _0x28ecbe = fe(_0x5e6c74);
    if (Ko(_0x48f162, _0x5e6c74, _0xa3ea59, _0x28ecbe, _0x3a4207)) {
      return "joined";
    }
    if (_0x48f162.gesture === "open" && _0x5e6c74.gesture === "open" && _0xa3ea59 && _0x28ecbe && Math.abs(_0xa3ea59.y) > 0.5 && Math.abs(_0x28ecbe.y) > 0.5 && _0xa3ea59.y * _0x28ecbe.y > 0) {
      return "unknown";
    }
  }
  if ((_0x5e6c74 || (_0x5cad5c.length === 1 ? _0x5cad5c[0] : null))?.gesture === "pinch") {
    return "pinch";
  } else if (_0x5cad5c.length === 2 && _0x5cad5c.every(_0x19e548 => _0x19e548.gesture === "open")) {
    return "spread";
  } else if (_0x5cad5c.length !== 1) {
    if (_0x5cad5c.length) {
      return "unknown";
    } else {
      return "none";
    }
  } else if (_primary && Object.hasOwn(xt, _primary.gesture)) {
    return _primary.gesture;
  } else if (_0x5cad5c.some(_0x26c36b => _0x26c36b.gesture === "fist")) {
    return "fist";
  } else if (_primary?.gesture === "open") {
    return "open";
  } else if (_0x5cad5c.length) {
    return "unknown";
  } else {
    return "none";
  }
}
var Bt = class {
  resetPair() {
    this.lastPair = null;
    this.lastSeen = -Infinity;
    this.contact = null;
    this.edgeHeld = !1;
    this.nearEdges = !1;
    this.inwardSince = null;
    this.startGap = null;
  }
  reset() {
    this.resetPair();
    this.singleSide = null;
    this.lastFrame = null;
    this.frameInterval = 0;
  }
  constructor() {
    this.reset();
  }
  update(_0x5dde43, _0x3f8c54, _0x1fc9fd) {
    let _0x4e4d0f = _0x5dde43.length === 1 ? _0x5dde43[0].side : null;
    let _0x53d25e = this.lastFrame === null ? 0 : _0x1fc9fd - this.lastFrame;
    let _0x22b8ab = _0x53d25e >= 2000;
    let _0x52a088 = Math.max(350, this.frameInterval * 3);
    if (_0x4e4d0f !== this.singleSide || _0x22b8ab || _0x53d25e > _0x52a088) {
      this.singleSince = _0x1fc9fd;
    }
    this.frameInterval = _0x22b8ab ? 0 : (this.frameInterval + _0x53d25e) / 2;
    this.singleSide = _0x4e4d0f;
    this.lastFrame = _0x1fc9fd;
    let _0x429c66 = this.trackPair(_0x5dde43, _0x3f8c54, _0x1fc9fd);
    if (_0x4e4d0f && _0x1fc9fd - this.singleSince < 280 && (Object.hasOwn(xt, _0x429c66.action) || _0x429c66.action === "open" || _0x429c66.action === "fist")) {
      return {
        action: "unknown",
        gap: null
      };
    } else {
      return _0x429c66;
    }
  }
  trackPair(_0x55bb27, _0x32bd7a, _0x462777) {
    let _0x2d96ce = Qo(_0x55bb27, _0x32bd7a);
    let _0x500099 = _0x55bb27.length === 2 ? Math.hypot(_0x55bb27[0].points[9].x - _0x55bb27[1].points[9].x, (_0x55bb27[0].points[9].y - _0x55bb27[1].points[9].y) * _0x32bd7a) : null;
    let _0x54835d = _0x462777 - this.lastSeen < 300;
    let _0x2a5ef1 = _0x55bb27.map(_0x4b2f37 => _0x4b2f37.points[9].x);
    if (_0x2d96ce === "spread" && !this.edgeHeld) {
      this.startGap = Math.min(this.startGap ?? _0x500099, _0x500099);
    }
    let _0x456bd6 = _0x55bb27.length === 2 && Math.min(..._0x2a5ef1) <= 0.12 && Math.max(..._0x2a5ef1) >= 0.88;
    let _0x534910 = this.nearEdges && _0x54835d && _0x55bb27.length === 1 && (_0x2a5ef1[0] <= 0.12 || _0x2a5ef1[0] >= 0.88);
    if (!this.edgeHeld && (_0x456bd6 && this.startGap !== null && _0x500099 - this.startGap > 0.05 && (_0x2d96ce === "spread" || _0x54835d && this.lastPair === "spread") || _0x534910)) {
      this.edgeHeld = true;
    }
    if (this.edgeHeld) {
      if (_0x2a5ef1.some(_0x422f90 => _0x422f90 > 0.18 && _0x422f90 < 0.82)) {
        this.inwardSince ??= _0x462777;
      } else {
        this.inwardSince = null;
      }
      if (_0x2d96ce !== "joined" && (this.inwardSince === null || _0x462777 - this.inwardSince < 150)) {
        return {
          action: "edgeHold",
          gap: null
        };
      }
      this.edgeHeld = !1;
      this.inwardSince = null;
      this.nearEdges = !1;
    }
    if (_0x2d96ce === "spread") {
      this.nearEdges = _0x500099 - this.startGap > 0.05 && Math.min(..._0x2a5ef1) <= 0.19 && Math.max(..._0x2a5ef1) >= 0.81;
    }
    if (_0x2d96ce === "joined") {
      let _0x2a2076 = _0x55bb27[0].points;
      let _0x400aeb = _0x55bb27[1].points;
      this.contact = {
        x: (_0x2a2076[9].x + _0x400aeb[9].x) / 2,
        y: (_0x2a2076[9].y + _0x400aeb[9].y) / 2,
        radius: Math.hypot(_0x2a2076[9].x - _0x2a2076[0].x, (_0x2a2076[9].y - _0x2a2076[0].y) * _0x32bd7a)
      };
    } else if (this.lastPair === "joined" && this.contact && _0x55bb27.length) {
      let {
        x: _0x1889a4,
        y: _0x56e434,
        radius: _0xa9b193
      } = this.contact;
      let _0x3fe678 = _0x55bb27.every(({
        points: _0x166f33
      }) => Math.hypot(_0x166f33[9].x - _0x1889a4, (_0x166f33[9].y - _0x56e434) * _0x32bd7a) < _0xa9b193);
      let _0x443713 = _0x55bb27.some(_0x302a7a => Math.abs(fe(_0x302a7a)?.x) > 0.48);
      if (_0x3fe678 && (_0x443713 || _0x54835d) && ["open", "four", "unknown", "spread"].includes(_0x2d96ce)) {
        return {
          action: "joined",
          gap: null
        };
      }
    }
    if (_0x2d96ce === "joined" || _0x2d96ce === "spread") {
      this.lastPair = _0x2d96ce;
      this.lastSeen = _0x462777;
    } else if (_0x54835d && (_0x2d96ce === "open" || _0x2d96ce === "unknown" || _0x2d96ce === "none")) {
      if (this.lastPair === "spread" && _0x500099 !== null) {
        return {
          action: "spread",
          gap: _0x500099,
          startGap: this.startGap
        };
      }
      if (this.lastPair === "joined") {
        return {
          action: "joined",
          gap: null
        };
      }
      if (this.lastPair === "spread") {
        return {
          action: "unknown",
          gap: null
        };
      }
    } else {
      this.resetPair();
    }
    if (_0x2d96ce === "joined") {
      this.startGap = null;
    }
    return {
      action: _0x2d96ce,
      gap: _0x500099,
      startGap: this.startGap
    };
  }
};
var Gt = class {
  constructor() {
    this.reset();
  }
  reset() {
    this.held = !1;
    this.pressAt = null;
    this.releaseAt = null;
    this.releaseKind = null;
    this.releaseSamples = 0;
  }
  update(_0x3a42f9, _0x310642, _0x33359e, _0x11ea9d) {
    if (_0x11ea9d === "joined") {
      _0x3a42f9 = null;
    }
    if (_0x11ea9d === "edgeHold" && _0x3a42f9) {
      let _0x41c297 = _0x4e67ff => {
        let _0x3886e0 = _0x3a42f9.points?.[_0x4e67ff];
        return _0x3886e0 && _0x3886e0.x > 0.01 && _0x3886e0.x < 0.99 && _0x3886e0.y > 0.01 && _0x3886e0.y < 0.99;
      };
      if (!_0x41c297(4) || !_0x41c297(8)) {
        _0x3a42f9 = null;
      }
    }
    if (_0x3a42f9?.gesture === "pinch") {
      this.releaseAt = null;
      if (this.held || (this.pressAt ??= _0x310642, _0x310642 - this.pressAt < 35)) {
        return null;
      } else {
        this.held = true;
        return "press";
      }
    }
    this.pressAt = null;
    if (!this.held) {
      return null;
    }
    let _0x3aef8c = !Number.isFinite(_0x3a42f9?.ratio);
    let _0x139952 = Number.isFinite(_0x3a42f9?.screenRatio);
    let _0xa5e7aa = !_0x3aef8c && _0x3a42f9.ratio > _0x33359e + 0.1;
    let _0x5f1a39 = _0x139952 && _0x3a42f9.screenRatio <= _0x33359e + 0.04;
    if (!_0x3aef8c && (!_0xa5e7aa || _0x5f1a39 && _0x3a42f9.ratio < _0x33359e + 0.35)) {
      this.releaseAt = null;
      return null;
    }
    let _0x43c203 = _0x3aef8c ? "missing" : _0x5f1a39 ? "depth" : "apart";
    if (this.releaseAt === null || _0x43c203 !== this.releaseKind) {
      this.releaseAt = _0x310642;
      this.releaseKind = _0x43c203;
      this.releaseSamples = 0;
    }
    this.releaseSamples++;
    let _0xf7a65a = _0x3aef8c ? 550 : _0x5f1a39 ? 360 : 120;
    if (_0x310642 - this.releaseAt < _0xf7a65a || !_0x3aef8c && this.releaseSamples < 3) {
      return null;
    } else {
      this.reset();
      return "release";
    }
  }
};
var Dt = class {
  enabled = !1;
  lastNote = -Infinity;
  setEnabled(_0x5f3150) {
    if (this.enabled !== _0x5f3150) {
      this.enabled = _0x5f3150;
      if (this.context && this.output) {
        this.output.gain.setTargetAtTime(_0x5f3150 ? 0.085 : 0, this.context.currentTime, 0.025);
      }
    }
  }
  unlock() {
    if (!!this.enabled && typeof AudioContext !== "undefined") {
      if (!this.context) {
        try {
          this.context = new AudioContext();
        } catch {
          return;
        }
        this.output = this.context.createGain();
        this.output.gain.value = 0.085;
        this.output.connect(this.context.destination);
      }
      if (this.context.state === "suspended") {
        this.context.resume().catch(() => {});
      }
    }
  }
  play(_0x19fa89) {
    let _0x22a377 = this.context;
    if (!this.enabled || !_0x22a377 || _0x22a377.state !== "running" || _0x22a377.currentTime - this.lastNote < 0.25) {
      return;
    }
    this.lastNote = _0x22a377.currentTime;
    let _0x539c8a = _0x19fa89 === "tree" ? [[659.25, 0], [880, 0.11]] : [[783.99, 0]];
    for (let [_0x33a73c, _0x513f6b] of _0x539c8a) {
      for (let [_0x17310a, _0x3b726e, _0x304176] of [[1, 0.28, 0.7], [2.01, 0.105, 0.45], [3.76, 0.055, 0.22]]) {
        let _0x5f5c1c = _0x22a377.currentTime + 0.012 + _0x513f6b;
        let _0x312b90 = _0x22a377.createOscillator();
        let _0x346ce4 = _0x22a377.createGain();
        _0x312b90.frequency.value = _0x33a73c * _0x17310a;
        _0x346ce4.gain.setValueAtTime(0.0001, _0x5f5c1c);
        _0x346ce4.gain.exponentialRampToValueAtTime(_0x3b726e, _0x5f5c1c + 0.015);
        _0x346ce4.gain.exponentialRampToValueAtTime(0.0001, _0x5f5c1c + _0x304176);
        _0x312b90.connect(_0x346ce4);
        _0x346ce4.connect(this.output);
        _0x312b90.onended = () => {
          _0x312b90.disconnect();
          _0x346ce4.disconnect();
        };
        _0x312b90.start(_0x5f5c1c);
        _0x312b90.stop(_0x5f5c1c + _0x304176 + 0.02);
      }
    }
  }
  dispose() {
    if (this.context) {
      this.context.close().catch(() => {});
    }
    this.context = null;
    this.output = null;
  }
};
var Jo = (_0xb4056a, _0x447d94 = 0, _0x5e4a0f = 1) => Math.min(_0x5e4a0f, Math.max(_0x447d94, _0xb4056a));
var tt = (_0x57bcd0, _0x2ff058, _0x115626) => _0x57bcd0 + (_0x2ff058 - _0x57bcd0) * _0x115626;
function ti(_0x5cb33d, _0x400fae, _0xa3a50c = 1920, _0x2f4e22 = 1080) {
  let _0x3a8f01 = Math.min(_0xa3a50c / 1920, _0x2f4e22 / 1080);
  let _0x2bed17 = Math.min(_0x5cb33d, _0x400fae);
  let _0xa5dbd2 = Jo(Math.min(_0x3a8f01, _0x2bed17 / 220), 0.55, 1.35);
  let _0x28bae7 = _0xa5dbd2 * 15;
  let _0x452ea9 = _0xa5dbd2 * 27;
  let _0x21db98 = _0xa5dbd2 * 20;
  let _0x2ff760 = Math.ceil(_0xa5dbd2 * 124);
  let _0x11d67e = _0x5cb33d;
  let _0x55be0e = _0x400fae;
  let _0x54b37a = _0x2ff760;
  let _0x27e3a9 = _0x2ff760;
  let _0x399400 = Math.ceil(_0x11d67e + _0x2ff760 * 2);
  let _0x5221b2 = Math.ceil(_0x55be0e + _0x2ff760 * 2);
  const _0x3507ae = {
    uScale: _0xa5dbd2,
    matSide: _0x28bae7,
    matBot: _0x452ea9,
    mw: _0x21db98,
    bleed: _0x2ff760,
    canvasW: _0x399400,
    canvasH: _0x5221b2,
    x0: _0x54b37a,
    y0: _0x27e3a9,
    fw: _0x11d67e,
    fh: _0x55be0e,
    closeSize: _0xa5dbd2 * 37,
    closeOffset: _0xa5dbd2 * 2.5,
    bottomOffset: _0x452ea9 + _0x21db98
  };
  return _0x3507ae;
}
function Ot(_0x678989, _0x1b6c5e, _0x3ba1ea, _0xbbd22f, _0x921838, _0xe1f3cd, _0x1ef1b9, _0x476614, _0x17b576, _0x34a392, _0x5cf885, _0x44dba9, _0x3d5238, _0x15ea1b) {
  let _0x2cf8de = _0x678989.createLinearGradient(_0x34a392, _0x5cf885, _0x44dba9, _0x3d5238);
  for (let [_0x501178, _0x1d7d37] of _0x15ea1b) {
    _0x2cf8de.addColorStop(_0x501178, _0x1d7d37);
  }
  _0x678989.fillStyle = _0x2cf8de;
  _0x678989.beginPath();
  _0x678989.moveTo(_0x1b6c5e, _0x3ba1ea);
  _0x678989.lineTo(_0xbbd22f, _0x921838);
  _0x678989.lineTo(_0xe1f3cd, _0x1ef1b9);
  _0x678989.lineTo(_0x476614, _0x17b576);
  _0x678989.closePath();
  _0x678989.fill();
}
function Wt(_0x19fdfa, _0x3659ac, _0x332620, _0x2c4f00, _0x4aad13, _0x3a2b60, _0xa44af3, _0x36e95f) {
  let _0x583d79 = Math.hypot(_0x2c4f00 - _0x3659ac, _0x4aad13 - _0x332620);
  let _0x2745a9 = Math.max(2, Math.floor(_0x583d79 / _0xa44af3));
  for (let _0x50df26 = 1; _0x50df26 < _0x2745a9; _0x50df26++) {
    let _0x5b11a2 = _0x50df26 / _0x2745a9;
    let _0x1324bc = tt(_0x3659ac, _0x2c4f00, _0x5b11a2);
    let _0x1a2dbb = tt(_0x332620, _0x4aad13, _0x5b11a2);
    _0x19fdfa.fillStyle = "rgba(42, 26, 7, 0.48)";
    _0x19fdfa.beginPath();
    _0x19fdfa.arc(_0x1324bc + _0x36e95f * 0.6, _0x1a2dbb + _0x36e95f * 0.8, _0x3a2b60, 0, Math.PI * 2);
    _0x19fdfa.fill();
    _0x19fdfa.fillStyle = "#E8C478";
    _0x19fdfa.beginPath();
    _0x19fdfa.arc(_0x1324bc, _0x1a2dbb, _0x3a2b60, 0, Math.PI * 2);
    _0x19fdfa.fill();
    _0x19fdfa.fillStyle = "#FFFDF0";
    _0x19fdfa.beginPath();
    _0x19fdfa.arc(_0x1324bc - _0x3a2b60 * 0.34, _0x1a2dbb - _0x3a2b60 * 0.34, _0x3a2b60 * 0.38, 0, Math.PI * 2);
    _0x19fdfa.fill();
  }
}
function zt(_0x256c32, _0x89e9d6, _0x2920da, _0x22366c, _0xc44316, _0x2bc746, _0x561302) {
  let _0x3c4e30 = _0x89e9d6 + _0x22366c * _0x2bc746 * 0.5;
  let _0x3b89f4 = _0x2920da + _0xc44316 * _0x2bc746 * 0.5;
  let _0x9ac3bc = _0x561302 * 30;
  let _0x4da176 = _0x561302 * 4.6;
  _0x256c32.save();
  _0x256c32.lineCap = "round";
  let _0x501352 = [{
    ax: 1,
    ay: 0,
    nx: 0,
    ny: 1
  }, {
    ax: 0,
    ay: 1,
    nx: 1,
    ny: 0
  }];
  for (let _0x6923b9 of _0x501352) {
    let _0x5b5759 = _0x3c4e30;
    let _0x3dad0e = _0x3b89f4;
    let _0x4d340f = _0x3c4e30 + _0x22366c * _0x6923b9.ax * (_0x9ac3bc * 0.45) + _0xc44316 * _0x6923b9.nx * _0x4da176 * 1.1;
    let _0x213c70 = _0x3b89f4 + _0xc44316 * _0x6923b9.ay * (_0x9ac3bc * 0.45) + _0x22366c * _0x6923b9.ny * _0x4da176 * 1.1;
    let _0x1bb5e8 = _0x3c4e30 + _0x22366c * _0x6923b9.ax * (_0x9ac3bc * 0.82) - _0xc44316 * _0x6923b9.nx * _0x4da176 * 0.85;
    let _0x21dc4a = _0x3b89f4 + _0xc44316 * _0x6923b9.ay * (_0x9ac3bc * 0.82) - _0x22366c * _0x6923b9.ny * _0x4da176 * 0.85;
    let _0x306c63 = _0x3c4e30 + _0x22366c * _0x6923b9.ax * _0x9ac3bc;
    let _0x207783 = _0x3b89f4 + _0xc44316 * _0x6923b9.ay * _0x9ac3bc;
    _0x256c32.strokeStyle = "rgba(66, 42, 10, 0.55)";
    _0x256c32.lineWidth = _0x561302 * 2;
    _0x256c32.beginPath();
    _0x256c32.moveTo(_0x5b5759 + _0x561302 * 0.7, _0x3dad0e + _0x561302 * 0.9);
    _0x256c32.bezierCurveTo(_0x4d340f + _0x561302 * 0.7, _0x213c70 + _0x561302 * 0.9, _0x1bb5e8 + _0x561302 * 0.7, _0x21dc4a + _0x561302 * 0.9, _0x306c63 + _0x561302 * 0.7, _0x207783 + _0x561302 * 0.9);
    _0x256c32.stroke();
    _0x256c32.strokeStyle = "#FFF3CC";
    _0x256c32.lineWidth = _0x561302 * 1.35;
    _0x256c32.beginPath();
    _0x256c32.moveTo(_0x5b5759, _0x3dad0e);
    _0x256c32.bezierCurveTo(_0x4d340f, _0x213c70, _0x1bb5e8, _0x21dc4a, _0x306c63, _0x207783);
    _0x256c32.stroke();
    _0x256c32.fillStyle = "#FFF8E0";
    _0x256c32.beginPath();
    _0x256c32.arc(_0x306c63, _0x207783, _0x561302 * 1.7, 0, Math.PI * 2);
    _0x256c32.fill();
  }
  _0x256c32.fillStyle = "#6A4614";
  _0x256c32.beginPath();
  _0x256c32.arc(_0x3c4e30, _0x3b89f4, _0x561302 * 3.2, 0, Math.PI * 2);
  _0x256c32.fill();
  _0x256c32.fillStyle = "#FFF4CE";
  _0x256c32.beginPath();
  _0x256c32.arc(_0x3c4e30, _0x3b89f4, _0x561302 * 2.2, 0, Math.PI * 2);
  _0x256c32.fill();
  _0x256c32.restore();
}
function ei(_0xfcc5a7, _0x4631c5, _0x3ec245, _0x586983, _0x1ff8e7) {
  let _0xa75bf5 = _0x3ec245 + _0x586983 * 0.44;
  _0xfcc5a7.save();
  _0xfcc5a7.lineCap = "round";
  for (let _0x492891 of [-1, 1]) {
    let _0x53d698 = _0x4631c5 + _0x492891 * 9 * _0x1ff8e7;
    let _0x580777 = _0x4631c5 + _0x492891 * 34 * _0x1ff8e7;
    let _0x35879f = _0x4631c5 + _0x492891 * 18 * _0x1ff8e7;
    let _0x4a4b81 = _0xa75bf5 - _0x1ff8e7 * 6.5;
    let _0x25172b = _0x4631c5 + _0x492891 * 28 * _0x1ff8e7;
    let _0x5aec1e = _0xa75bf5 + _0x1ff8e7 * 4.5;
    _0xfcc5a7.strokeStyle = "rgba(66, 42, 10, 0.55)";
    _0xfcc5a7.lineWidth = _0x1ff8e7 * 2.1;
    _0xfcc5a7.beginPath();
    _0xfcc5a7.moveTo(_0x53d698, _0xa75bf5 + _0x1ff8e7 * 0.8);
    _0xfcc5a7.bezierCurveTo(_0x35879f, _0x4a4b81 + _0x1ff8e7 * 0.8, _0x25172b, _0x5aec1e + _0x1ff8e7 * 0.8, _0x580777, _0xa75bf5 - _0x1ff8e7 * 1.2);
    _0xfcc5a7.stroke();
    _0xfcc5a7.strokeStyle = "#FFF4CE";
    _0xfcc5a7.lineWidth = _0x1ff8e7 * 1.35;
    _0xfcc5a7.beginPath();
    _0xfcc5a7.moveTo(_0x53d698, _0xa75bf5);
    _0xfcc5a7.bezierCurveTo(_0x35879f, _0x4a4b81, _0x25172b, _0x5aec1e, _0x580777, _0xa75bf5 - _0x1ff8e7 * 2);
    _0xfcc5a7.stroke();
    _0xfcc5a7.fillStyle = "#FFF6D8";
    _0xfcc5a7.beginPath();
    _0xfcc5a7.arc(_0x580777, _0xa75bf5 - _0x1ff8e7 * 2, _0x1ff8e7 * 1.6, 0, Math.PI * 2);
    _0xfcc5a7.fill();
  }
  _0xfcc5a7.fillStyle = "#FFFDF2";
  _0xfcc5a7.beginPath();
  for (let _0x5846c4 = 0; _0x5846c4 < 8; _0x5846c4++) {
    let _0x2cdbc4 = -Math.PI / 2 + _0x5846c4 * Math.PI / 4;
    let _0x4cfdfc = _0x5846c4 % 2 ? _0x1ff8e7 * 2.6 : _0x1ff8e7 * 8.4;
    _0xfcc5a7.lineTo(_0x4631c5 + _0x4cfdfc * Math.cos(_0x2cdbc4), _0xa75bf5 + _0x4cfdfc * Math.sin(_0x2cdbc4));
  }
  _0xfcc5a7.closePath();
  _0xfcc5a7.fill();
  _0xfcc5a7.restore();
}
function ft(_0x36f1e4, _0x5381c2, _0x3646c5, _0xfb2338, _0x2f1713, _0x547e4d, _0x4b1367) {
  _0x36f1e4.save();
  let _0xaf7371 = _0x5381c2 + Math.cos(_0xfb2338) * _0x2f1713;
  let _0x29c99f = _0x3646c5 + Math.sin(_0xfb2338) * _0x2f1713;
  _0x36f1e4.strokeStyle = "#2B1F14";
  _0x36f1e4.lineWidth = _0x4b1367 * 2.2;
  _0x36f1e4.lineCap = "round";
  _0x36f1e4.beginPath();
  _0x36f1e4.moveTo(_0x5381c2, _0x3646c5);
  _0x36f1e4.lineTo(_0xaf7371 * 0.92 + _0x5381c2 * 0.08, _0x29c99f * 0.92 + _0x3646c5 * 0.08);
  _0x36f1e4.stroke();
  let _0x44a818 = Math.max(10, Math.round(_0x2f1713 / (_0x4b1367 * 4.8)));
  for (let _0x2e8bc3 = 1; _0x2e8bc3 <= _0x44a818; _0x2e8bc3++) {
    let _0x2aa879 = _0x2e8bc3 / _0x44a818;
    let _0x1c6f7c = tt(_0x5381c2, _0xaf7371, _0x2aa879);
    let _0x5c843a = tt(_0x3646c5, _0x29c99f, _0x2aa879);
    let _0x1f57c2 = _0x2f1713 * _0x547e4d * (0.34 + Math.sin(_0x2aa879 * Math.PI) * 0.16) * (1 - _0x2aa879 * 0.35);
    for (let _0x5e5125 of [-1, 1]) {
      let _0xea9df7 = _0xfb2338 + _0x5e5125 * (0.48 + _0x2e8bc3 % 2 * 0.14);
      let _0x5616da = _0x1c6f7c + Math.cos(_0xea9df7) * _0x1f57c2;
      let _0x53beca = _0x5c843a + Math.sin(_0xea9df7) * _0x1f57c2;
      _0x36f1e4.strokeStyle = _0x2e8bc3 % 3 === 0 ? "#0E3824" : _0x2e8bc3 % 2 === 0 ? "#185437" : "#2C7B53";
      _0x36f1e4.lineWidth = _0x4b1367 * 1.6;
      _0x36f1e4.beginPath();
      _0x36f1e4.moveTo(_0x1c6f7c, _0x5c843a);
      _0x36f1e4.lineTo(_0x5616da, _0x53beca);
      _0x36f1e4.stroke();
      if (_0x2e8bc3 % 4 === 0) {
        _0x36f1e4.strokeStyle = "rgba(232, 248, 255, 0.38)";
        _0x36f1e4.lineWidth = _0x4b1367 * 1;
        _0x36f1e4.beginPath();
        _0x36f1e4.moveTo(tt(_0x1c6f7c, _0x5616da, 0.7), tt(_0x5c843a, _0x53beca, 0.7));
        _0x36f1e4.lineTo(_0x5616da, _0x53beca);
        _0x36f1e4.stroke();
      }
    }
  }
  _0x36f1e4.restore();
}
function it(_0x25d02e, _0x167018, _0x37386c, _0x5d10a3, _0x5d19aa, _0x29b27a, _0x1f342c) {
  _0x25d02e.save();
  _0x25d02e.translate(_0x167018, _0x37386c);
  _0x25d02e.rotate(_0x5d10a3);
  let _0x2a5a9f = (_0xa84872, _0x5cbd77) => {
    _0x25d02e.beginPath();
    _0x25d02e.moveTo(_0xa84872, _0x5cbd77);
    _0x25d02e.quadraticCurveTo(_0xa84872 + _0x5d19aa * 0.22, _0x5cbd77 - _0x29b27a * 0.85, _0xa84872 + _0x5d19aa * 0.26, _0x5cbd77 - _0x29b27a * 1.05);
    _0x25d02e.quadraticCurveTo(_0xa84872 + _0x5d19aa * 0.4, _0x5cbd77 - _0x29b27a * 0.45, _0xa84872 + _0x5d19aa * 0.56, _0x5cbd77 - _0x29b27a * 0.92);
    _0x25d02e.quadraticCurveTo(_0xa84872 + _0x5d19aa * 0.72, _0x5cbd77 - _0x29b27a * 0.38, _0xa84872 + _0x5d19aa * 0.84, _0x5cbd77 - _0x29b27a * 0.58);
    _0x25d02e.quadraticCurveTo(_0xa84872 + _0x5d19aa * 0.92, _0x5cbd77 - _0x29b27a * 0.16, _0xa84872 + _0x5d19aa, _0x5cbd77);
    _0x25d02e.quadraticCurveTo(_0xa84872 + _0x5d19aa * 0.92, _0x5cbd77 + _0x29b27a * 0.16, _0xa84872 + _0x5d19aa * 0.84, _0x5cbd77 + _0x29b27a * 0.58);
    _0x25d02e.quadraticCurveTo(_0xa84872 + _0x5d19aa * 0.72, _0x5cbd77 + _0x29b27a * 0.38, _0xa84872 + _0x5d19aa * 0.56, _0x5cbd77 + _0x29b27a * 0.92);
    _0x25d02e.quadraticCurveTo(_0xa84872 + _0x5d19aa * 0.4, _0x5cbd77 + _0x29b27a * 0.45, _0xa84872 + _0x5d19aa * 0.26, _0x5cbd77 + _0x29b27a * 1.05);
    _0x25d02e.quadraticCurveTo(_0xa84872 + _0x5d19aa * 0.22, _0x5cbd77 + _0x29b27a * 0.85, _0xa84872, _0x5cbd77);
    _0x25d02e.closePath();
  };
  _0x2a5a9f(_0x1f342c * 2, _0x1f342c * 2.8);
  _0x25d02e.fillStyle = "rgba(6, 10, 6, 0.45)";
  _0x25d02e.fill();
  _0x2a5a9f(0, 0);
  let _0x240b81 = _0x25d02e.createLinearGradient(0, -_0x29b27a, _0x5d19aa, _0x29b27a);
  _0x240b81.addColorStop(0, "#0F3D26");
  _0x240b81.addColorStop(0.5, "#1B613E");
  _0x240b81.addColorStop(1, "#31895B");
  _0x25d02e.fillStyle = _0x240b81;
  _0x25d02e.fill();
  _0x25d02e.strokeStyle = "rgba(255, 232, 175, 0.52)";
  _0x25d02e.lineWidth = _0x1f342c * 0.9;
  _0x25d02e.stroke();
  _0x25d02e.strokeStyle = "rgba(246, 218, 146, 0.62)";
  _0x25d02e.lineWidth = _0x1f342c * 0.9;
  _0x25d02e.beginPath();
  _0x25d02e.moveTo(_0x1f342c * 2, 0);
  _0x25d02e.lineTo(_0x5d19aa * 0.88, 0);
  _0x25d02e.stroke();
  _0x25d02e.restore();
}
function pt(_0x5cf594, _0x3bb308, _0x1d4406, _0x3737f2) {
  _0x5cf594.fillStyle = "rgba(0, 0, 0, 0.42)";
  _0x5cf594.beginPath();
  _0x5cf594.arc(_0x3bb308 + _0x3737f2 * 0.28, _0x1d4406 + _0x3737f2 * 0.36, _0x3737f2, 0, Math.PI * 2);
  _0x5cf594.fill();
  let _0x41439a = _0x5cf594.createRadialGradient(_0x3bb308 - _0x3737f2 * 0.32, _0x1d4406 - _0x3737f2 * 0.32, _0x3737f2 * 0.08, _0x3bb308, _0x1d4406, _0x3737f2);
  _0x41439a.addColorStop(0, "#FF7578");
  _0x41439a.addColorStop(0.45, "#D11E28");
  _0x41439a.addColorStop(1, "#6A0910");
  _0x5cf594.fillStyle = _0x41439a;
  _0x5cf594.beginPath();
  _0x5cf594.arc(_0x3bb308, _0x1d4406, _0x3737f2, 0, Math.PI * 2);
  _0x5cf594.fill();
  _0x5cf594.fillStyle = "rgba(255, 255, 255, 0.90)";
  _0x5cf594.beginPath();
  _0x5cf594.arc(_0x3bb308 - _0x3737f2 * 0.34, _0x1d4406 - _0x3737f2 * 0.34, _0x3737f2 * 0.26, 0, Math.PI * 2);
  _0x5cf594.fill();
}
function to(_0x26943a, _0x3e6d12, _0x326d94, _0x68a679, _0x2fd1b7, _0x22255f) {
  _0x26943a.save();
  _0x26943a.translate(_0x3e6d12, _0x326d94);
  _0x26943a.rotate(_0x2fd1b7);
  _0x26943a.strokeStyle = "#FCE6AC";
  _0x26943a.lineWidth = _0x22255f * 2.1;
  _0x26943a.beginPath();
  _0x26943a.arc(0, -_0x68a679 * 0.08, _0x68a679 * 0.14, 0, Math.PI * 2);
  _0x26943a.stroke();
  let _0x4d3d73 = (_0x233ae5, _0x5602c6) => {
    _0x26943a.beginPath();
    _0x26943a.moveTo(_0x233ae5 - _0x68a679 * 0.22, _0x5602c6);
    _0x26943a.bezierCurveTo(_0x233ae5 - _0x68a679 * 0.34, _0x5602c6 + _0x68a679 * 0.12, _0x233ae5 - _0x68a679 * 0.36, _0x5602c6 + _0x68a679 * 0.56, _0x233ae5 - _0x68a679 * 0.54, _0x5602c6 + _0x68a679 * 0.8);
    _0x26943a.quadraticCurveTo(_0x233ae5, _0x5602c6 + _0x68a679 * 0.94, _0x233ae5 + _0x68a679 * 0.54, _0x5602c6 + _0x68a679 * 0.8);
    _0x26943a.bezierCurveTo(_0x233ae5 + _0x68a679 * 0.36, _0x5602c6 + _0x68a679 * 0.56, _0x233ae5 + _0x68a679 * 0.34, _0x5602c6 + _0x68a679 * 0.12, _0x233ae5 + _0x68a679 * 0.22, _0x5602c6);
    _0x26943a.quadraticCurveTo(_0x233ae5, _0x5602c6 - _0x68a679 * 0.1, _0x233ae5 - _0x68a679 * 0.22, _0x5602c6);
    _0x26943a.closePath();
  };
  _0x4d3d73(_0x22255f * 2.4, _0x22255f * 3.6);
  _0x26943a.fillStyle = "rgba(10, 6, 2, 0.48)";
  _0x26943a.fill();
  _0x26943a.fillStyle = "#3E2506";
  _0x26943a.beginPath();
  _0x26943a.ellipse(0, _0x68a679 * 0.82, _0x68a679 * 0.44, _0x68a679 * 0.12, 0, 0, Math.PI * 2);
  _0x26943a.fill();
  let _0x2a1c89 = _0x26943a.createRadialGradient(-_0x68a679 * 0.05, _0x68a679 * 0.86, 1, 0, _0x68a679 * 0.89, _0x68a679 * 0.14);
  _0x2a1c89.addColorStop(0, "#FFF1BE");
  _0x2a1c89.addColorStop(0.55, "#D49A3A");
  _0x2a1c89.addColorStop(1, "#5D3A08");
  _0x26943a.fillStyle = _0x2a1c89;
  _0x26943a.beginPath();
  _0x26943a.arc(0, _0x68a679 * 0.89, _0x68a679 * 0.14, 0, Math.PI * 2);
  _0x26943a.fill();
  _0x4d3d73(0, 0);
  let _0x413e07 = _0x26943a.createLinearGradient(-_0x68a679 * 0.52, 0, _0x68a679 * 0.52, _0x68a679 * 0.85);
  _0x413e07.addColorStop(0, "#8A5D17");
  _0x413e07.addColorStop(0.24, "#FFF6D4");
  _0x413e07.addColorStop(0.46, "#E4B85A");
  _0x413e07.addColorStop(0.72, "#9A691B");
  _0x413e07.addColorStop(0.88, "#F6DA8E");
  _0x413e07.addColorStop(1, "#623E0A");
  _0x26943a.fillStyle = _0x413e07;
  _0x26943a.fill();
  _0x26943a.strokeStyle = "rgba(255, 248, 224, 0.72)";
  _0x26943a.lineWidth = _0x22255f * 1.1;
  _0x26943a.stroke();
  _0x26943a.fillStyle = "rgba(255, 253, 242, 0.65)";
  _0x26943a.beginPath();
  _0x26943a.ellipse(-_0x68a679 * 0.16, _0x68a679 * 0.4, _0x68a679 * 0.075, _0x68a679 * 0.3, -0.14, 0, Math.PI * 2);
  _0x26943a.fill();
  _0x26943a.strokeStyle = "rgba(255, 246, 210, 0.85)";
  _0x26943a.lineWidth = _0x22255f * 1.4;
  _0x26943a.beginPath();
  _0x26943a.moveTo(-_0x68a679 * 0.36, _0x68a679 * 0.66);
  _0x26943a.quadraticCurveTo(0, _0x68a679 * 0.76, _0x68a679 * 0.36, _0x68a679 * 0.66);
  _0x26943a.stroke();
  _0x26943a.restore();
}
function qt(_0x3117e4, _0x54c9a4, _0x1210eb, _0x232f6a) {
  let [_0x5877da, _0x289680, _0x408432, _0x478715, _0x5cfa9c, _0x31c0c9, _0xcee20d, _0x4d1d1d] = _0x54c9a4;
  let _0x1b2041 = _0x1210eb * 0.5;
  let _0x262059 = 22;
  let _0x610a8b = [];
  let _0x22d673 = [];
  let _0x1d8285 = 1;
  let _0x10e589 = 0;
  for (let _0x41db41 = 0; _0x41db41 <= _0x262059; _0x41db41++) {
    let _0x14eb59 = _0x41db41 / _0x262059;
    let _0x294cf5 = 1 - _0x14eb59;
    let _0x3316c7 = _0x294cf5 ** 3 * _0x5877da + _0x294cf5 ** 2 * 3 * _0x14eb59 * _0x408432 + _0x294cf5 * 3 * _0x14eb59 ** 2 * _0x5cfa9c + _0x14eb59 ** 3 * _0xcee20d;
    let _0x18522d = _0x294cf5 ** 3 * _0x289680 + _0x294cf5 ** 2 * 3 * _0x14eb59 * _0x478715 + _0x294cf5 * 3 * _0x14eb59 ** 2 * _0x31c0c9 + _0x14eb59 ** 3 * _0x4d1d1d;
    let _0x55c4ae = _0x294cf5 ** 2 * 3 * (_0x408432 - _0x5877da) + _0x294cf5 * 6 * _0x14eb59 * (_0x5cfa9c - _0x408432) + _0x14eb59 ** 2 * 3 * (_0xcee20d - _0x5cfa9c);
    let _0x862b00 = _0x294cf5 ** 2 * 3 * (_0x478715 - _0x289680) + _0x294cf5 * 6 * _0x14eb59 * (_0x31c0c9 - _0x478715) + _0x14eb59 ** 2 * 3 * (_0x4d1d1d - _0x31c0c9);
    let _0x287f91 = Math.hypot(_0x55c4ae, _0x862b00) || 1;
    let _0x40e312 = _0x55c4ae / _0x287f91;
    let _0x245e4f = _0x862b00 / _0x287f91;
    let _0x1b5196 = -_0x245e4f;
    let _0x14aa12 = _0x40e312;
    if (_0x41db41 === _0x262059) {
      _0x1d8285 = _0x40e312;
      _0x10e589 = _0x245e4f;
    }
    _0x610a8b.push([_0x3316c7 + _0x1b5196 * _0x1b2041, _0x18522d + _0x14aa12 * _0x1b2041]);
    _0x22d673.push([_0x3316c7 - _0x1b5196 * _0x1b2041, _0x18522d - _0x14aa12 * _0x1b2041]);
  }
  let _0x47f8c9 = _0x1210eb * 0.62;
  let _0x487ee0 = [_0xcee20d - _0x1d8285 * _0x47f8c9, _0x4d1d1d - _0x10e589 * _0x47f8c9];
  let _0x8202ab = (_0x58f014, _0x566944) => {
    _0x3117e4.beginPath();
    _0x3117e4.moveTo(_0x610a8b[0][0] + _0x58f014, _0x610a8b[0][1] + _0x566944);
    for (let _0x85866f = 1; _0x85866f <= _0x262059; _0x85866f++) {
      _0x3117e4.lineTo(_0x610a8b[_0x85866f][0] + _0x58f014, _0x610a8b[_0x85866f][1] + _0x566944);
    }
    _0x3117e4.lineTo(_0x487ee0[0] + _0x58f014, _0x487ee0[1] + _0x566944);
    for (let _0x4347ed = _0x262059; _0x4347ed >= 0; _0x4347ed--) {
      _0x3117e4.lineTo(_0x22d673[_0x4347ed][0] + _0x58f014, _0x22d673[_0x4347ed][1] + _0x566944);
    }
    _0x3117e4.closePath();
  };
  _0x3117e4.save();
  _0x8202ab(_0x232f6a * 2, _0x232f6a * 3);
  _0x3117e4.fillStyle = "rgba(15, 4, 4, 0.45)";
  _0x3117e4.fill();
  _0x8202ab(0, 0);
  let _0x45785d = _0x3117e4.createLinearGradient(_0x5877da, _0x289680, _0xcee20d, _0x4d1d1d);
  _0x45785d.addColorStop(0, "#D82230");
  _0x45785d.addColorStop(0.35, "#9E0E1A");
  _0x45785d.addColorStop(0.65, "#E42C3A");
  _0x45785d.addColorStop(1, "#850A14");
  _0x3117e4.fillStyle = _0x45785d;
  _0x3117e4.fill();
  _0x3117e4.save();
  _0x8202ab(0, 0);
  _0x3117e4.clip();
  _0x3117e4.strokeStyle = "rgba(255, 200, 195, 0.42)";
  _0x3117e4.lineWidth = _0x1210eb * 0.24;
  _0x3117e4.beginPath();
  _0x3117e4.moveTo(_0x5877da, _0x289680);
  _0x3117e4.bezierCurveTo(_0x408432, _0x478715, _0x5cfa9c, _0x31c0c9, _0xcee20d, _0x4d1d1d);
  _0x3117e4.stroke();
  _0x3117e4.restore();
  _0x3117e4.strokeStyle = "#F7DC94";
  _0x3117e4.lineWidth = _0x232f6a * 1.65;
  _0x3117e4.lineCap = "round";
  _0x3117e4.lineJoin = "round";
  _0x3117e4.beginPath();
  _0x3117e4.moveTo(_0x610a8b[0][0], _0x610a8b[0][1]);
  for (let _0x132146 = 1; _0x132146 <= _0x262059; _0x132146++) {
    _0x3117e4.lineTo(_0x610a8b[_0x132146][0], _0x610a8b[_0x132146][1]);
  }
  _0x3117e4.lineTo(_0x487ee0[0], _0x487ee0[1]);
  _0x3117e4.lineTo(_0x22d673[_0x262059][0], _0x22d673[_0x262059][1]);
  for (let _0x5752e7 = _0x262059 - 1; _0x5752e7 >= 0; _0x5752e7--) {
    _0x3117e4.lineTo(_0x22d673[_0x5752e7][0], _0x22d673[_0x5752e7][1]);
  }
  _0x3117e4.stroke();
  _0x3117e4.restore();
}
function io(_0x5c00ad, _0x1b4872, _0x475274, _0x5b2210, _0xd8db87, _0x52c47b) {
  _0x5c00ad.save();
  _0x5c00ad.translate(_0x1b4872, _0x475274);
  _0x5c00ad.rotate(_0xd8db87);
  let _0xb674e1 = _0x5b2210 * 48 * _0x52c47b;
  let _0xddbed7 = _0x5b2210 * 26 * _0x52c47b;
  _0x5c00ad.fillStyle = "rgba(10, 2, 2, 0.48)";
  for (let _0x69508a of [-1, 1]) {
    _0x5c00ad.beginPath();
    _0x5c00ad.moveTo(_0x69508a * 4 * _0x52c47b, _0x52c47b * 3);
    _0x5c00ad.bezierCurveTo(_0x69508a * _0xb674e1 * 0.45, -_0xddbed7 * 1.15, _0x69508a * _0xb674e1 * 1.05, -_0xddbed7 * 0.72, _0x69508a * _0xb674e1 * 0.96, _0x52c47b * 2);
    _0x5c00ad.bezierCurveTo(_0x69508a * _0xb674e1 * 1.02, _0xddbed7 * 0.86, _0x69508a * _0xb674e1 * 0.42, _0xddbed7 * 1.05, _0x69508a * 4 * _0x52c47b, _0x52c47b * 6);
    _0x5c00ad.closePath();
    _0x5c00ad.fill();
  }
  for (let _0x1544e6 of [-1, 1]) {
    _0x5c00ad.beginPath();
    _0x5c00ad.moveTo(0, 0);
    _0x5c00ad.bezierCurveTo(_0x1544e6 * _0xb674e1 * 0.42, -_0xddbed7 * 1.25, _0x1544e6 * _0xb674e1 * 1.08, -_0xddbed7 * 0.78, _0x1544e6 * _0xb674e1 * 0.96, 0);
    _0x5c00ad.bezierCurveTo(_0x1544e6 * _0xb674e1 * 1.04, _0xddbed7 * 0.85, _0x1544e6 * _0xb674e1 * 0.38, _0xddbed7 * 1.05, 0, _0x52c47b * 2);
    _0x5c00ad.closePath();
    let _0x1d4f1d = _0x5c00ad.createLinearGradient(0, -_0xddbed7, _0x1544e6 * _0xb674e1, _0xddbed7);
    _0x1d4f1d.addColorStop(0, "#FF4757");
    _0x1d4f1d.addColorStop(0.45, "#BA1322");
    _0x1d4f1d.addColorStop(1, "#6B0711");
    _0x5c00ad.fillStyle = _0x1d4f1d;
    _0x5c00ad.fill();
    _0x5c00ad.strokeStyle = "#F7DC94";
    _0x5c00ad.lineWidth = _0x52c47b * 1.9 * _0x5b2210;
    _0x5c00ad.stroke();
    _0x5c00ad.fillStyle = "rgba(42, 2, 6, 0.55)";
    _0x5c00ad.beginPath();
    _0x5c00ad.moveTo(_0x1544e6 * 4 * _0x52c47b, 0);
    _0x5c00ad.bezierCurveTo(_0x1544e6 * _0xb674e1 * 0.34, -_0xddbed7 * 0.45, _0x1544e6 * _0xb674e1 * 0.68, -_0xddbed7 * 0.25, _0x1544e6 * _0xb674e1 * 0.72, 0);
    _0x5c00ad.bezierCurveTo(_0x1544e6 * _0xb674e1 * 0.65, _0xddbed7 * 0.3, _0x1544e6 * _0xb674e1 * 0.3, _0xddbed7 * 0.35, _0x1544e6 * 4 * _0x52c47b, _0x52c47b * 2);
    _0x5c00ad.closePath();
    _0x5c00ad.fill();
    _0x5c00ad.strokeStyle = "rgba(255, 224, 226, 0.48)";
    _0x5c00ad.lineWidth = _0x52c47b * 2 * _0x5b2210;
    _0x5c00ad.lineCap = "round";
    _0x5c00ad.beginPath();
    _0x5c00ad.moveTo(_0x1544e6 * _0xb674e1 * 0.22, -_0xddbed7 * 0.56);
    _0x5c00ad.quadraticCurveTo(_0x1544e6 * _0xb674e1 * 0.56, -_0xddbed7 * 0.78, _0x1544e6 * _0xb674e1 * 0.82, -_0xddbed7 * 0.38);
    _0x5c00ad.stroke();
  }
  let _0x1f19c1 = _0x5b2210 * 13.5 * _0x52c47b;
  let _0x4687eb = _0x5b2210 * 14.5 * _0x52c47b;
  _0x5c00ad.fillStyle = "rgba(10, 2, 2, 0.45)";
  _0x5c00ad.beginPath();
  _0x5c00ad.roundRect(-_0x1f19c1 * 0.5 + _0x52c47b * 1.5, -_0x4687eb * 0.5 + _0x52c47b * 2, _0x1f19c1, _0x4687eb, _0x52c47b * 4.5);
  _0x5c00ad.fill();
  let _0x29bdb4 = _0x5c00ad.createRadialGradient(-_0x1f19c1 * 0.2, -_0x4687eb * 0.2, 1, 0, 0, _0x4687eb);
  _0x29bdb4.addColorStop(0, "#FF5263");
  _0x29bdb4.addColorStop(0.5, "#C41626");
  _0x29bdb4.addColorStop(1, "#680710");
  _0x5c00ad.fillStyle = _0x29bdb4;
  _0x5c00ad.beginPath();
  _0x5c00ad.roundRect(-_0x1f19c1 * 0.5, -_0x4687eb * 0.5, _0x1f19c1, _0x4687eb, _0x52c47b * 4.5);
  _0x5c00ad.fill();
  _0x5c00ad.strokeStyle = "#FCE6AC";
  _0x5c00ad.lineWidth = _0x52c47b * 1.8 * _0x5b2210;
  _0x5c00ad.stroke();
  _0x5c00ad.restore();
}
function eo(_0x19a6bc, _0x2a63d8, _0x54c289, _0x218f3f, _0x5c00ce, _0x16eeca) {
  _0x19a6bc.save();
  let _0xdd6345 = _0x218f3f * 0.58;
  let _0xb0971d = _0x218f3f * 0.4;
  _0x19a6bc.fillStyle = "#F0CB74";
  _0x19a6bc.strokeStyle = "#6E4914";
  _0x19a6bc.lineWidth = _0x16eeca * 0.9;
  _0x19a6bc.beginPath();
  _0x19a6bc.roundRect(_0x2a63d8 - _0xdd6345 * 0.5, _0x54c289 - _0x218f3f - _0xb0971d * 0.65, _0xdd6345, _0xb0971d, _0x16eeca * 2);
  _0x19a6bc.fill();
  _0x19a6bc.stroke();
  _0x19a6bc.fillStyle = "rgba(0, 0, 0, 0.45)";
  _0x19a6bc.beginPath();
  _0x19a6bc.arc(_0x2a63d8 + _0x218f3f * 0.16, _0x54c289 + _0x218f3f * 0.22, _0x218f3f, 0, Math.PI * 2);
  _0x19a6bc.fill();
  let _0x386869 = _0x19a6bc.createRadialGradient(_0x2a63d8 - _0x218f3f * 0.34, _0x54c289 - _0x218f3f * 0.34, _0x218f3f * 0.08, _0x2a63d8, _0x54c289, _0x218f3f);
  if (_0x5c00ce === "gold") {
    _0x386869.addColorStop(0, "#FFFDF0");
    _0x386869.addColorStop(0.32, "#F7D782");
    _0x386869.addColorStop(0.76, "#B88128");
    _0x386869.addColorStop(1, "#593909");
  } else {
    _0x386869.addColorStop(0, "#FF9E9E");
    _0x386869.addColorStop(0.28, "#DF2431");
    _0x386869.addColorStop(0.75, "#8A0B15");
    _0x386869.addColorStop(1, "#3C0307");
  }
  _0x19a6bc.fillStyle = _0x386869;
  _0x19a6bc.beginPath();
  _0x19a6bc.arc(_0x2a63d8, _0x54c289, _0x218f3f, 0, Math.PI * 2);
  _0x19a6bc.fill();
  _0x19a6bc.save();
  _0x19a6bc.beginPath();
  _0x19a6bc.arc(_0x2a63d8, _0x54c289, _0x218f3f, 0, Math.PI * 2);
  _0x19a6bc.clip();
  _0x19a6bc.strokeStyle = _0x5c00ce === "gold" ? "rgba(130, 18, 28, 0.70)" : "rgba(252, 230, 168, 0.85)";
  _0x19a6bc.lineWidth = Math.max(1.4, _0x218f3f * 0.14);
  _0x19a6bc.beginPath();
  _0x19a6bc.moveTo(_0x2a63d8 - _0x218f3f, _0x54c289 - _0x218f3f * 0.08);
  _0x19a6bc.quadraticCurveTo(_0x2a63d8, _0x54c289 + _0x218f3f * 0.32, _0x2a63d8 + _0x218f3f, _0x54c289 - _0x218f3f * 0.08);
  _0x19a6bc.stroke();
  _0x19a6bc.restore();
  _0x19a6bc.fillStyle = "rgba(255, 255, 255, 0.82)";
  _0x19a6bc.beginPath();
  _0x19a6bc.ellipse(_0x2a63d8 - _0x218f3f * 0.36, _0x54c289 - _0x218f3f * 0.34, _0x218f3f * 0.22, _0x218f3f * 0.13, -0.55, 0, Math.PI * 2);
  _0x19a6bc.fill();
  _0x19a6bc.restore();
}
function oi(_0x1d6799, _0x4d15cf, _0x3df911, _0x481282, _0x3fb5b9) {
  _0x1d6799.save();
  _0x1d6799.fillStyle = "rgba(0, 0, 0, 0.42)";
  _0x1d6799.beginPath();
  for (let _0x2f0281 = 0; _0x2f0281 < 10; _0x2f0281++) {
    let _0x587b1e = -Math.PI / 2 + _0x2f0281 * Math.PI / 5;
    let _0x853422 = _0x2f0281 % 2 ? _0x481282 * 0.42 : _0x481282;
    _0x1d6799.lineTo(_0x4d15cf + _0x3fb5b9 * 2 + _0x853422 * Math.cos(_0x587b1e), _0x3df911 + _0x3fb5b9 * 2.5 + _0x853422 * Math.sin(_0x587b1e));
  }
  _0x1d6799.closePath();
  _0x1d6799.fill();
  let _0x4d8c73 = _0x1d6799.createLinearGradient(_0x4d15cf - _0x481282, _0x3df911 - _0x481282, _0x4d15cf + _0x481282, _0x3df911 + _0x481282);
  _0x4d8c73.addColorStop(0, "#FFFDF2");
  _0x4d8c73.addColorStop(0.45, "#F5D177");
  _0x4d8c73.addColorStop(1, "#9A691B");
  _0x1d6799.fillStyle = _0x4d8c73;
  _0x1d6799.beginPath();
  for (let _0x5233dd = 0; _0x5233dd < 10; _0x5233dd++) {
    let _0x5850b3 = -Math.PI / 2 + _0x5233dd * Math.PI / 5;
    let _0xccd6b1 = _0x5233dd % 2 ? _0x481282 * 0.42 : _0x481282;
    _0x1d6799.lineTo(_0x4d15cf + _0xccd6b1 * Math.cos(_0x5850b3), _0x3df911 + _0xccd6b1 * Math.sin(_0x5850b3));
  }
  _0x1d6799.closePath();
  _0x1d6799.fill();
  _0x1d6799.strokeStyle = "rgba(255, 248, 224, 0.8)";
  _0x1d6799.lineWidth = _0x3fb5b9 * 0.9;
  _0x1d6799.stroke();
  _0x1d6799.restore();
}
function ii(_0x309ff0, _0x5ec1f7, _0x259911, _0x490803, _0x66ac42) {
  let _0x3271c2 = _0x490803 - _0x5ec1f7;
  let _0x330afa = [{
    f0: 0.2,
    f1: 0.39,
    h: 6.5
  }, {
    f0: 0.61,
    f1: 0.8,
    h: 6.2
  }];
  _0x309ff0.save();
  for (let _0x3f0b1a of _0x330afa) {
    let _0x18cebe = _0x5ec1f7 + _0x3271c2 * _0x3f0b1a.f0;
    let _0xef2d36 = _0x5ec1f7 + _0x3271c2 * _0x3f0b1a.f1;
    let _0x12132a = (_0x18cebe + _0xef2d36) * 0.5;
    let _0x1db9a0 = _0x3f0b1a.h * _0x66ac42;
    let _0x461017 = _0x309ff0.createLinearGradient(0, _0x259911 - _0x1db9a0, 0, _0x259911 + _0x66ac42 * 5);
    _0x461017.addColorStop(0, "rgba(255, 255, 255, 0.94)");
    _0x461017.addColorStop(0.55, "rgba(232, 243, 255, 0.86)");
    _0x461017.addColorStop(1, "rgba(182, 208, 238, 0.0)");
    _0x309ff0.fillStyle = _0x461017;
    _0x309ff0.beginPath();
    _0x309ff0.moveTo(_0x18cebe, _0x259911 + _0x66ac42 * 2);
    _0x309ff0.bezierCurveTo(tt(_0x18cebe, _0x12132a, 0.45), _0x259911 - _0x1db9a0, tt(_0x12132a, _0xef2d36, 0.55), _0x259911 - _0x1db9a0 * 0.92, _0xef2d36, _0x259911 + _0x66ac42 * 2);
    _0x309ff0.quadraticCurveTo(_0x12132a, _0x259911 + _0x66ac42 * 5.5, _0x18cebe, _0x259911 + _0x66ac42 * 2);
    _0x309ff0.closePath();
    _0x309ff0.fill();
  }
  _0x309ff0.restore();
}
function oo(_0x1596cf, _0x47d428, _0x2976e2, _0xb58dc9, _0x55a8c9, _0x2f6b23, _0x3240cf, _0x4fed1d, _0x292bfb = !1, _0x4b402a = 0) {
  if (_0x2976e2 <= _0x47d428 + _0x4fed1d * 16) {
    return;
  }
  _0x1596cf.save();
  let _0x4bfcec = (_0x2f6b23 ? 7.5 : 6.5) * _0x4fed1d;
  _0x1596cf.strokeStyle = "rgba(92, 68, 30, 0.78)";
  _0x1596cf.lineWidth = _0x4fed1d * 1.15;
  _0x1596cf.beginPath();
  let _0x594831 = _0x55a8c9 - 1;
  for (let _0x3a0285 = 0; _0x3a0285 < _0x594831; _0x3a0285++) {
    let _0x59f025 = tt(_0x47d428, _0x2976e2, _0x3a0285 / _0x594831);
    let _0xbe134a = tt(_0x47d428, _0x2976e2, (_0x3a0285 + 1) / _0x594831);
    let _0x34f63a = (_0x59f025 + _0xbe134a) * 0.5;
    if (!_0x292bfb || !(Math.abs(_0x34f63a - _0x4b402a) < _0x4fed1d * 76)) {
      _0x1596cf.moveTo(_0x59f025, _0xb58dc9);
      _0x1596cf.quadraticCurveTo(_0x34f63a, _0xb58dc9 + (_0x2f6b23 ? _0x4bfcec : _0x4bfcec * 0.85), _0xbe134a, _0xb58dc9);
    }
  }
  _0x1596cf.stroke();
  for (let _0x4c91f = 0; _0x4c91f < _0x55a8c9; _0x4c91f++) {
    let _0x7a70ef = (_0x4c91f + 0.5) / _0x55a8c9;
    let _0x118a46 = tt(_0x47d428, _0x2976e2, _0x7a70ef);
    if (_0x292bfb && Math.abs(_0x118a46 - _0x4b402a) < _0x4fed1d * 78) {
      continue;
    }
    let _0x394464 = _0xb58dc9 + Math.sin(_0x7a70ef * _0x594831 % 1 * Math.PI) * (_0x4bfcec * 0.52);
    let _0x1aa528 = 0.62 + Math.sin(_0x3240cf * 3.8 + _0x4c91f * 1.45) * 0.38;
    let _0x52ebf8 = (12.5 + _0x1aa528 * 3.5) * _0x4fed1d;
    let _0x3e2bd3 = _0x1596cf.createRadialGradient(_0x118a46, _0x394464, 0, _0x118a46, _0x394464, _0x52ebf8);
    _0x3e2bd3.addColorStop(0, `rgba(255, 246, 200, ${(_0x1aa528 * 0.88).toFixed(4)})`);
    _0x3e2bd3.addColorStop(0.32, `rgba(255, 202, 92, ${(_0x1aa528 * 0.42).toFixed(4)})`);
    _0x3e2bd3.addColorStop(1, "rgba(255, 170, 50, 0)");
    _0x1596cf.fillStyle = _0x3e2bd3;
    _0x1596cf.beginPath();
    _0x1596cf.arc(_0x118a46, _0x394464, _0x52ebf8, 0, Math.PI * 2);
    _0x1596cf.fill();
    _0x1596cf.fillStyle = _0x4c91f % 3 === 1 ? "#FFF4C8" : "#FFFDF2";
    _0x1596cf.beginPath();
    _0x1596cf.arc(_0x118a46, _0x394464, _0x4fed1d * 2.7, 0, Math.PI * 2);
    _0x1596cf.fill();
  }
  _0x1596cf.restore();
}
function ni(_0x30d57c, _0x4da63c, _0x9c02ee, _0x46d328, _0x2e53be, _0x14074a, _0x116091) {
  _0x30d57c.save();
  _0x30d57c.translate(_0x4da63c, _0x9c02ee);
  _0x30d57c.rotate(_0x2e53be);
  _0x30d57c.globalAlpha *= _0x14074a;
  let _0x1fcf3e = _0x30d57c.createRadialGradient(0, 0, 0, 0, 0, _0x46d328 * 1.6);
  _0x1fcf3e.addColorStop(0, "rgba(232, 246, 255, 0.28)");
  _0x1fcf3e.addColorStop(1, "rgba(200, 228, 255, 0)");
  _0x30d57c.fillStyle = _0x1fcf3e;
  _0x30d57c.beginPath();
  _0x30d57c.arc(0, 0, _0x46d328 * 1.6, 0, Math.PI * 2);
  _0x30d57c.fill();
  _0x30d57c.strokeStyle = "rgba(246, 252, 255, 0.92)";
  _0x30d57c.lineWidth = Math.max(1, _0x116091 * 1.35);
  _0x30d57c.lineCap = "round";
  for (let _0x363222 = 0; _0x363222 < 6; _0x363222++) {
    let _0x120289 = _0x363222 * Math.PI / 3;
    let _0x2a4bec = Math.cos(_0x120289);
    let _0xfebc8e = Math.sin(_0x120289);
    _0x30d57c.beginPath();
    _0x30d57c.moveTo(0, 0);
    _0x30d57c.lineTo(_0x2a4bec * _0x46d328, _0xfebc8e * _0x46d328);
    _0x30d57c.stroke();
    let _0x2a21c3 = _0x2a4bec * _0x46d328 * 0.56;
    let _0x30f0cf = _0xfebc8e * _0x46d328 * 0.56;
    let _0x1418c3 = _0x46d328 * 0.3;
    _0x30d57c.beginPath();
    _0x30d57c.moveTo(_0x2a21c3 + Math.cos(_0x120289 + 0.65) * _0x1418c3, _0x30f0cf + Math.sin(_0x120289 + 0.65) * _0x1418c3);
    _0x30d57c.lineTo(_0x2a21c3, _0x30f0cf);
    _0x30d57c.lineTo(_0x2a21c3 + Math.cos(_0x120289 - 0.65) * _0x1418c3, _0x30f0cf + Math.sin(_0x120289 - 0.65) * _0x1418c3);
    _0x30d57c.stroke();
  }
  _0x30d57c.restore();
}
function si(_0x42f910, _0x594a0b, _0x2be767, _0x4eb6c0, _0x260bf3) {
  _0x42f910.save();
  ft(_0x42f910, _0x594a0b, _0x2be767, -0.02, _0x260bf3 * 132, 0.26, _0x260bf3);
  ft(_0x42f910, _0x594a0b, _0x2be767, 1.58, _0x260bf3 * 126, 0.25, _0x260bf3);
  ft(_0x42f910, _0x594a0b - _0x260bf3 * 4, _0x2be767 - _0x260bf3 * 4, 0.72, _0x260bf3 * 74, 0.28, _0x260bf3);
  it(_0x42f910, _0x594a0b - _0x260bf3 * 4, _0x2be767 + _0x260bf3 * 2, 0.1, _0x260bf3 * 44, _0x260bf3 * 11.5, _0x260bf3);
  it(_0x42f910, _0x594a0b + _0x260bf3 * 2, _0x2be767 - _0x260bf3 * 2, -0.28, _0x260bf3 * 38, _0x260bf3 * 10.2, _0x260bf3);
  it(_0x42f910, _0x594a0b + _0x260bf3 * 2, _0x2be767 - _0x260bf3 * 4, 1.5, _0x260bf3 * 44, _0x260bf3 * 11.5, _0x260bf3);
  it(_0x42f910, _0x594a0b - _0x260bf3 * 4, _0x2be767 + _0x260bf3 * 2, 1.85, _0x260bf3 * 36, _0x260bf3 * 9.8, _0x260bf3);
  it(_0x42f910, _0x594a0b, _0x2be767, 0.78, _0x260bf3 * 32, _0x260bf3 * 8.8, _0x260bf3);
  qt(_0x42f910, [_0x594a0b + _0x260bf3 * 12, _0x2be767 - _0x260bf3 * 4, _0x594a0b + _0x260bf3 * 42, _0x2be767 - _0x260bf3 * 24, _0x594a0b + _0x260bf3 * 76, _0x2be767 + _0x260bf3 * 8, _0x594a0b + _0x260bf3 * 112, _0x2be767 - _0x260bf3 * 10], _0x260bf3 * 10.5, _0x260bf3);
  qt(_0x42f910, [_0x594a0b - _0x260bf3 * 4, _0x2be767 + _0x260bf3 * 12, _0x594a0b - _0x260bf3 * 26, _0x2be767 + _0x260bf3 * 40, _0x594a0b + _0x260bf3 * 6, _0x2be767 + _0x260bf3 * 72, _0x594a0b - _0x260bf3 * 12, _0x2be767 + _0x260bf3 * 106], _0x260bf3 * 10.5, _0x260bf3);
  let _0x52a8b3 = Math.sin(_0x4eb6c0 * 2.8) * 0.045;
  to(_0x42f910, _0x594a0b - _0x260bf3 * 13, _0x2be767 + _0x260bf3 * 15, _0x260bf3 * 30, 0.24 + _0x52a8b3, _0x260bf3);
  to(_0x42f910, _0x594a0b + _0x260bf3 * 11, _0x2be767 + _0x260bf3 * 21, _0x260bf3 * 28, -0.26 - _0x52a8b3 * 0.8, _0x260bf3);
  io(_0x42f910, _0x594a0b - _0x260bf3 * 2, _0x2be767 - _0x260bf3 * 2, 1, -0.45, _0x260bf3);
  let _0x2f9c50 = [[26, -7, 4.8], [34, -1, 4.4], [29, 6, 4.5], [-9, 25, 4.7], [-2, 33, 4.5], [-16, -11, 4.5], [14, -14, 4.8]];
  for (let [_0x3975ae, _0x5e5599, _0x2e74fc] of _0x2f9c50) {
    pt(_0x42f910, _0x594a0b + _0x3975ae * _0x260bf3, _0x2be767 + _0x5e5599 * _0x260bf3, _0x2e74fc * _0x260bf3);
  }
  _0x42f910.restore();
}
function ri(_0x187dd5, _0x28d700, _0x1d89cc, _0x30e0b1, _0x25adfd, _0x3c8282) {
  let _0x260347 = _0x28d700 - _0x30e0b1 * 0.48;
  let _0x8d18d7 = _0x1d89cc + _0x30e0b1 * 0.48;
  _0x187dd5.save();
  ft(_0x187dd5, _0x260347, _0x8d18d7, Math.PI + 0.04, _0x3c8282 * 86, 0.24, _0x3c8282);
  ft(_0x187dd5, _0x260347, _0x8d18d7, Math.PI * 0.5 - 0.04, _0x3c8282 * 90, 0.24, _0x3c8282);
  it(_0x187dd5, _0x260347, _0x8d18d7, Math.PI + 0.14, _0x3c8282 * 34, _0x3c8282 * 9.2, _0x3c8282);
  it(_0x187dd5, _0x260347, _0x8d18d7, Math.PI * 0.5 - 0.14, _0x3c8282 * 34, _0x3c8282 * 9.2, _0x3c8282);
  qt(_0x187dd5, [_0x260347 + _0x3c8282 * 2, _0x8d18d7 + _0x3c8282 * 6, _0x260347 + _0x3c8282 * 22, _0x8d18d7 + _0x3c8282 * 32, _0x260347 - _0x3c8282 * 2, _0x8d18d7 + _0x3c8282 * 56, _0x260347 + _0x3c8282 * 14, _0x8d18d7 + _0x3c8282 * 82], _0x3c8282 * 8.8, _0x3c8282);
  io(_0x187dd5, _0x260347 + _0x3c8282 * 2, _0x8d18d7 - _0x3c8282 * 2, 0.72, 0.52, _0x3c8282);
  pt(_0x187dd5, _0x260347 - _0x3c8282 * 18, _0x8d18d7 - _0x3c8282 * 4, _0x3c8282 * 4.2);
  pt(_0x187dd5, _0x260347 - _0x3c8282 * 10, _0x8d18d7 - _0x3c8282 * 10, _0x3c8282 * 4);
  pt(_0x187dd5, _0x260347 + _0x3c8282 * 12, _0x8d18d7 + _0x3c8282 * 14, _0x3c8282 * 4.2);
  let _0x2bdaf7 = _0x28d700 + _0x3c8282 * 10;
  let _0x4f0173 = _0x1d89cc + _0x3c8282 * 96;
  _0x187dd5.strokeStyle = "rgba(249, 224, 154, 0.85)";
  _0x187dd5.lineWidth = _0x3c8282 * 1.2;
  _0x187dd5.beginPath();
  _0x187dd5.moveTo(_0x260347 + _0x3c8282 * 8, _0x8d18d7 + _0x3c8282 * 28);
  _0x187dd5.lineTo(_0x2bdaf7, _0x4f0173 - _0x3c8282 * 8);
  _0x187dd5.stroke();
  oi(_0x187dd5, _0x2bdaf7 + Math.sin(_0x25adfd * 2.4) * 1.4 * _0x3c8282, _0x4f0173, _0x3c8282 * 10.5, _0x3c8282);
  _0x187dd5.restore();
}
function ai(_0x167401, _0x184c29, _0x1e9153, _0x3700c5, _0x4710a6) {
  let _0x1cf64a = _0x184c29 + _0x3700c5 * 0.5;
  let _0x2202bb = _0x1e9153 - _0x3700c5 * 0.5;
  _0x167401.save();
  ft(_0x167401, _0x1cf64a, _0x2202bb, -Math.PI * 0.5 - 0.03, _0x4710a6 * 98, 0.24, _0x4710a6);
  ft(_0x167401, _0x1cf64a, _0x2202bb, 0.02, _0x4710a6 * 108, 0.24, _0x4710a6);
  it(_0x167401, _0x1cf64a, _0x2202bb, -Math.PI * 0.5 + 0.14, _0x4710a6 * 38, _0x4710a6 * 10.2, _0x4710a6);
  it(_0x167401, _0x1cf64a, _0x2202bb, -0.14, _0x4710a6 * 38, _0x4710a6 * 10.2, _0x4710a6);
  it(_0x167401, _0x1cf64a, _0x2202bb, -0.78, _0x4710a6 * 30, _0x4710a6 * 8.6, _0x4710a6);
  qt(_0x167401, [_0x1cf64a + _0x4710a6 * 4, _0x2202bb + _0x4710a6 * 2, _0x1cf64a + _0x4710a6 * 34, _0x2202bb + _0x4710a6 * 20, _0x1cf64a + _0x4710a6 * 66, _0x2202bb - _0x4710a6 * 6, _0x1cf64a + _0x4710a6 * 96, _0x2202bb + _0x4710a6 * 10], _0x4710a6 * 9.2, _0x4710a6);
  eo(_0x167401, _0x1cf64a - _0x4710a6 * 2, _0x2202bb - _0x4710a6 * 2, _0x4710a6 * 13.5, "crimson", _0x4710a6);
  eo(_0x167401, _0x1cf64a + _0x4710a6 * 21, _0x2202bb + _0x4710a6 * 8, _0x4710a6 * 10.5, "gold", _0x4710a6);
  pt(_0x167401, _0x1cf64a - _0x4710a6 * 14, _0x2202bb - _0x4710a6 * 18, _0x4710a6 * 4.2);
  pt(_0x167401, _0x1cf64a + _0x4710a6 * 12, _0x2202bb - _0x4710a6 * 16, _0x4710a6 * 4);
  pt(_0x167401, _0x1cf64a - _0x4710a6 * 17, _0x2202bb + _0x4710a6 * 12, _0x4710a6 * 4.2);
  _0x167401.restore();
}
function li(_0x493090, _0x5a1ee3, _0x18b2c1, _0xf7298f) {
  let _0x16378d = _0xf7298f * 136;
  let _0x573836 = _0xf7298f * 17;
  let _0x18c5e8 = _0xf7298f * 3.2;
  let _0x23cf29 = _0x5a1ee3 - _0x16378d * 0.5;
  let _0x4aa220 = _0x18b2c1 - _0x573836 * 0.5;
  let _0x2a5216 = _0x23cf29 + _0x16378d;
  let _0x368ea4 = _0x4aa220 + _0x573836;
  let _0xae34fa = (_0x142bae, _0x21e2ab, _0x222540 = 0) => {
    let _0x513755 = Math.max(1, _0x18c5e8 - _0x222540 * 0.4);
    let _0x2cbde2 = _0x23cf29 + _0x142bae + _0x222540;
    let _0x2e56e5 = _0x4aa220 + _0x21e2ab + _0x222540;
    let _0x8b4239 = _0x2a5216 + _0x142bae - _0x222540;
    let _0x5d9ebe = _0x368ea4 + _0x21e2ab - _0x222540;
    _0x493090.beginPath();
    _0x493090.moveTo(_0x2cbde2 + _0x513755, _0x2e56e5);
    _0x493090.lineTo(_0x8b4239 - _0x513755, _0x2e56e5);
    _0x493090.lineTo(_0x8b4239, _0x2e56e5 + _0x513755);
    _0x493090.lineTo(_0x8b4239, _0x5d9ebe - _0x513755);
    _0x493090.lineTo(_0x8b4239 - _0x513755, _0x5d9ebe);
    _0x493090.lineTo(_0x2cbde2 + _0x513755, _0x5d9ebe);
    _0x493090.lineTo(_0x2cbde2, _0x5d9ebe - _0x513755);
    _0x493090.lineTo(_0x2cbde2, _0x2e56e5 + _0x513755);
    _0x493090.closePath();
  };
  _0x493090.save();
  _0xae34fa(_0xf7298f * 1.2, _0xf7298f * 1.8, 0);
  _0x493090.fillStyle = "rgba(38, 25, 9, 0.38)";
  _0x493090.fill();
  _0xae34fa(0, 0, 0);
  let _0x14f367 = _0x493090.createLinearGradient(_0x23cf29, _0x4aa220, _0x2a5216, _0x368ea4);
  _0x14f367.addColorStop(0, "#F8E2A6");
  _0x14f367.addColorStop(0.35, "#D4A552");
  _0x14f367.addColorStop(0.65, "#F2D48E");
  _0x14f367.addColorStop(1, "#AC7D31");
  _0x493090.fillStyle = _0x14f367;
  _0x493090.fill();
  _0x493090.strokeStyle = "rgba(255, 248, 224, 0.65)";
  _0x493090.lineWidth = _0xf7298f * 0.8;
  _0x493090.stroke();
  _0xae34fa(0, 0, _0xf7298f * 2.2);
  _0x493090.strokeStyle = "rgba(66, 42, 10, 0.72)";
  _0x493090.lineWidth = _0xf7298f * 0.85;
  _0x493090.stroke();
  _0x493090.fillStyle = "#4A300B";
  for (let _0x355878 of [_0x23cf29 + _0xf7298f * 6.5, _0x2a5216 - _0xf7298f * 6.5]) {
    _0x493090.beginPath();
    _0x493090.arc(_0x355878, _0x18b2c1, _0xf7298f * 1.15, 0, Math.PI * 2);
    _0x493090.fill();
  }
  _0x493090.fillStyle = "#422A0A";
  _0x493090.font = `600 ${(_0xf7298f * 8.5).toFixed(2)}px Georgia, serif`;
  _0x493090.textAlign = "center";
  _0x493090.textBaseline = "middle";
  _0x493090.fillText("✦  MERRY CHRISTMAS  ✦", _0x5a1ee3, _0x18b2c1 + _0xf7298f * 0.4);
  _0x493090.restore();
}
function hi(_0x398e7c, _0x23d570, _0x5b0566, _0x46b5c0, _0xf979aa) {
  _0x398e7c.save();
  _0x398e7c.fillStyle = "rgba(0, 0, 0, 0.45)";
  _0x398e7c.beginPath();
  _0x398e7c.arc(_0x23d570 + _0x46b5c0 * 0.06, _0x5b0566 + _0x46b5c0 * 0.1, _0x46b5c0 * 1.06, 0, Math.PI * 2);
  _0x398e7c.fill();
  let _0x1d56f7 = _0x398e7c.createRadialGradient(_0x23d570 - _0x46b5c0 * 0.25, _0x5b0566 - _0x46b5c0 * 0.25, _0x46b5c0 * 0.1, _0x23d570, _0x5b0566, _0x46b5c0);
  _0x1d56f7.addColorStop(0, "#1B3831");
  _0x1d56f7.addColorStop(1, "#0B1714");
  _0x398e7c.fillStyle = _0x1d56f7;
  _0x398e7c.beginPath();
  _0x398e7c.arc(_0x23d570, _0x5b0566, _0x46b5c0, 0, Math.PI * 2);
  _0x398e7c.fill();
  let _0xd32bc0 = _0x398e7c.createLinearGradient(_0x23d570 - _0x46b5c0, _0x5b0566 - _0x46b5c0, _0x23d570 + _0x46b5c0, _0x5b0566 + _0x46b5c0);
  _0xd32bc0.addColorStop(0, "#FFF1C9");
  _0xd32bc0.addColorStop(0.5, "#C89643");
  _0xd32bc0.addColorStop(1, "#F9E4B0");
  _0x398e7c.strokeStyle = _0xd32bc0;
  _0x398e7c.lineWidth = _0x46b5c0 * 0.12;
  _0x398e7c.beginPath();
  _0x398e7c.arc(_0x23d570, _0x5b0566, _0x46b5c0 * 0.94, 0, Math.PI * 2);
  _0x398e7c.stroke();
  _0x398e7c.strokeStyle = "rgba(249, 228, 176, 0.45)";
  _0x398e7c.lineWidth = _0x46b5c0 * 0.05;
  _0x398e7c.beginPath();
  _0x398e7c.arc(_0x23d570, _0x5b0566, _0x46b5c0 * 0.78, 0, Math.PI * 2);
  _0x398e7c.stroke();
  let _0x1e4370 = _0x46b5c0 * 0.62;
  let _0x520384 = Math.sin(_0xf979aa * 1.1) * 0.05;
  _0x398e7c.strokeStyle = "#FFF3CE";
  _0x398e7c.lineCap = "round";
  _0x398e7c.lineWidth = Math.max(1.2, _0x46b5c0 * 0.095);
  for (let _0x4280d7 = 0; _0x4280d7 < 6; _0x4280d7++) {
    let _0x2547d3 = _0x520384 + _0x4280d7 * Math.PI / 3;
    let _0x464597 = Math.cos(_0x2547d3);
    let _0x2ab5e6 = Math.sin(_0x2547d3);
    _0x398e7c.beginPath();
    _0x398e7c.moveTo(_0x23d570, _0x5b0566);
    _0x398e7c.lineTo(_0x23d570 + _0x464597 * _0x1e4370, _0x5b0566 + _0x2ab5e6 * _0x1e4370);
    _0x398e7c.stroke();
    let _0x321893 = _0x23d570 + _0x464597 * _0x1e4370 * 0.56;
    let _0x3dc3dd = _0x5b0566 + _0x2ab5e6 * _0x1e4370 * 0.56;
    let _0x50b819 = _0x1e4370 * 0.28;
    _0x398e7c.beginPath();
    _0x398e7c.moveTo(_0x321893 + Math.cos(_0x2547d3 + 0.62) * _0x50b819, _0x3dc3dd + Math.sin(_0x2547d3 + 0.62) * _0x50b819);
    _0x398e7c.lineTo(_0x321893, _0x3dc3dd);
    _0x398e7c.lineTo(_0x321893 + Math.cos(_0x2547d3 - 0.62) * _0x50b819, _0x3dc3dd + Math.sin(_0x2547d3 - 0.62) * _0x50b819);
    _0x398e7c.stroke();
    _0x398e7c.fillStyle = "#FFF8E2";
    _0x398e7c.beginPath();
    _0x398e7c.arc(_0x23d570 + _0x464597 * _0x1e4370 * 0.96, _0x5b0566 + _0x2ab5e6 * _0x1e4370 * 0.96, _0x46b5c0 * 0.065, 0, Math.PI * 2);
    _0x398e7c.fill();
  }
  _0x398e7c.fillStyle = "#FFFFFF";
  _0x398e7c.beginPath();
  _0x398e7c.arc(_0x23d570, _0x5b0566, _0x46b5c0 * 0.11, 0, Math.PI * 2);
  _0x398e7c.fill();
  _0x398e7c.restore();
}
function ci(_0x1c659e, _0x3fa96e, _0x3974fe = 0) {
  let {
    uScale: _0x270873,
    matSide: _0x154737,
    matBot: _0x34fe3a,
    mw: _0x5ed027,
    canvasW: _0x547181,
    canvasH: _0x1b1bd6,
    x0: _0x381f02,
    y0: _0x5a0006,
    fw: _0x22573a,
    fh: _0x2f470a
  } = _0x3fa96e;
  let _0x4f7215 = _0x381f02 + _0x22573a * 0.5;
  let _0x50170e = _0x5a0006 + _0x2f470a * 0.5;
  let _0x646ee7 = _0x381f02 + _0x22573a;
  let _0x5223fc = _0x5a0006 + _0x2f470a;
  let _0x550d3e = _0x381f02 - _0x154737;
  let _0x444e88 = _0x5a0006 - _0x154737;
  let _0x3ddb76 = _0x646ee7 + _0x154737;
  let _0x58e9b3 = _0x5223fc + _0x34fe3a;
  let _0x4ae6b1 = _0x550d3e - _0x5ed027;
  let _0x198e6f = _0x444e88 - _0x5ed027;
  let _0x54ab3a = _0x3ddb76 + _0x5ed027;
  let _0x5949f2 = _0x58e9b3 + _0x5ed027;
  let _0x1425d4 = _0x54ab3a - _0x4ae6b1;
  let _0x370710 = _0x5949f2 - _0x198e6f;
  _0x1c659e.save();
  _0x1c659e.save();
  _0x1c659e.beginPath();
  _0x1c659e.rect(0, 0, _0x547181, _0x1b1bd6);
  _0x1c659e.rect(_0x381f02, _0x5a0006, _0x22573a, _0x2f470a);
  _0x1c659e.clip("evenodd");
  let _0x4d48b7 = 0.85 + Math.sin(_0x3974fe * 4.2) * 0.15;
  for (let _0x75b2db = 5; _0x75b2db >= 0; _0x75b2db--) {
    let _0x82d14e = (_0x75b2db * 5.2 + 2.5) * _0x270873;
    _0x1c659e.fillStyle = `rgba(0, 0, 0, ${(0.12 - _0x75b2db * 0.015).toFixed(4)})`;
    _0x1c659e.fillRect(_0x4ae6b1 - _0x82d14e + _0x270873 * 4, _0x198e6f - _0x82d14e + _0x270873 * 11, _0x1425d4 + _0x82d14e * 2, _0x370710 + _0x82d14e * 2);
  }
  _0x1c659e.strokeStyle = `rgba(244, 208, 130, ${(_0x4d48b7 * 0.14).toFixed(4)})`;
  _0x1c659e.lineWidth = _0x270873 * 6;
  _0x1c659e.strokeRect(_0x4ae6b1 - _0x270873 * 2, _0x198e6f - _0x270873 * 2, _0x1425d4 + _0x270873 * 4, _0x370710 + _0x270873 * 4);
  _0x1c659e.restore();
  _0x1c659e.beginPath();
  _0x1c659e.rect(_0x550d3e, _0x444e88, _0x3ddb76 - _0x550d3e, _0x58e9b3 - _0x444e88);
  _0x1c659e.rect(_0x381f02, _0x5a0006, _0x22573a, _0x2f470a);
  let _0xcf5a6c = _0x1c659e.createLinearGradient(_0x550d3e, _0x444e88, _0x3ddb76, _0x58e9b3);
  _0xcf5a6c.addColorStop(0, "#F2E9D8");
  _0xcf5a6c.addColorStop(0.55, "#E6D9C2");
  _0xcf5a6c.addColorStop(1, "#D7C6A7");
  _0x1c659e.fillStyle = _0xcf5a6c;
  _0x1c659e.fill("evenodd");
  _0x1c659e.lineWidth = _0x270873 * 2.4;
  _0x1c659e.strokeStyle = "#9A8A6E";
  _0x1c659e.beginPath();
  _0x1c659e.moveTo(_0x381f02 - _0x270873 * 1.2, _0x5223fc + _0x270873 * 1.2);
  _0x1c659e.lineTo(_0x381f02 - _0x270873 * 1.2, _0x5a0006 - _0x270873 * 1.2);
  _0x1c659e.lineTo(_0x646ee7 + _0x270873 * 1.2, _0x5a0006 - _0x270873 * 1.2);
  _0x1c659e.stroke();
  _0x1c659e.strokeStyle = "#FFFDF7";
  _0x1c659e.beginPath();
  _0x1c659e.moveTo(_0x646ee7 + _0x270873 * 1.2, _0x5a0006 - _0x270873 * 1.2);
  _0x1c659e.lineTo(_0x646ee7 + _0x270873 * 1.2, _0x5223fc + _0x270873 * 1.2);
  _0x1c659e.lineTo(_0x381f02 - _0x270873 * 1.2, _0x5223fc + _0x270873 * 1.2);
  _0x1c659e.stroke();
  let _0x196f86 = _0x270873 * 4;
  _0x1c659e.strokeStyle = "rgba(182, 138, 62, 0.55)";
  _0x1c659e.lineWidth = _0x270873 * 0.8;
  _0x1c659e.strokeRect(_0x550d3e + _0x196f86, _0x444e88 + _0x196f86, _0x3ddb76 - _0x550d3e - _0x196f86 * 2, _0x58e9b3 - _0x444e88 - _0x196f86 * 2);
  let _0x6d8726 = _0x270873 * 5;
  _0x1c659e.strokeStyle = "#D2A656";
  _0x1c659e.lineWidth = _0x270873 * 1.5;
  _0x1c659e.strokeRect(_0x381f02 - _0x6d8726, _0x5a0006 - _0x6d8726, _0x22573a + _0x6d8726 * 2, _0x2f470a + _0x6d8726 * 2);
  Ot(_0x1c659e, _0x4ae6b1, _0x198e6f, _0x54ab3a, _0x198e6f, _0x3ddb76, _0x444e88, _0x550d3e, _0x444e88, 0, _0x198e6f, 0, _0x444e88, [[0, "#6E4C1B"], [0.1, "#FFF0C6"], [0.25, "#9B6F2A"], [0.44, "#FFF7DE"], [0.64, "#DFB668"], [0.8, "#8A6021"], [0.91, "#F7DE9E"], [1, "#4E3410"]]);
  Ot(_0x1c659e, _0x4ae6b1, _0x198e6f, _0x550d3e, _0x444e88, _0x550d3e, _0x58e9b3, _0x4ae6b1, _0x5949f2, _0x4ae6b1, 0, _0x550d3e, 0, [[0, "#654417"], [0.1, "#FFEBC0"], [0.25, "#946926"], [0.44, "#FFF3D3"], [0.64, "#D7AC5F"], [0.8, "#81591D"], [0.91, "#EFCF8C"], [1, "#472E0D"]]);
  Ot(_0x1c659e, _0x550d3e, _0x58e9b3, _0x3ddb76, _0x58e9b3, _0x54ab3a, _0x5949f2, _0x4ae6b1, _0x5949f2, 0, _0x58e9b3, 0, _0x5949f2, [[0, "#4A310E"], [0.1, "#F4D796"], [0.24, "#7E571E"], [0.46, "#C89848"], [0.68, "#916625"], [0.86, "#5A3C12"], [0.94, "#B98A3C"], [1, "#362107"]]);
  Ot(_0x1c659e, _0x54ab3a, _0x198e6f, _0x54ab3a, _0x5949f2, _0x3ddb76, _0x58e9b3, _0x3ddb76, _0x444e88, _0x3ddb76, 0, _0x54ab3a, 0, [[0, "#4E3410"], [0.1, "#F5DA9A"], [0.24, "#845D22"], [0.46, "#D0A151"], [0.68, "#9A6E29"], [0.86, "#624214"], [0.94, "#C59546"], [1, "#3D2609"]]);
  let _0x58da45 = _0x5ed027 * 0.24;
  let _0x4b951a = _0x270873 * 8.5;
  let _0x538c55 = _0x270873 * 1.65;
  Wt(_0x1c659e, _0x550d3e - _0x58da45, _0x444e88 - _0x58da45, _0x3ddb76 + _0x58da45, _0x444e88 - _0x58da45, _0x538c55, _0x4b951a, _0x270873);
  Wt(_0x1c659e, _0x550d3e - _0x58da45, _0x58e9b3 + _0x58da45, _0x3ddb76 + _0x58da45, _0x58e9b3 + _0x58da45, _0x538c55, _0x4b951a, _0x270873);
  Wt(_0x1c659e, _0x550d3e - _0x58da45, _0x444e88 - _0x58da45, _0x550d3e - _0x58da45, _0x58e9b3 + _0x58da45, _0x538c55, _0x4b951a, _0x270873);
  Wt(_0x1c659e, _0x3ddb76 + _0x58da45, _0x444e88 - _0x58da45, _0x3ddb76 + _0x58da45, _0x58e9b3 + _0x58da45, _0x538c55, _0x4b951a, _0x270873);
  _0x1c659e.strokeStyle = "rgba(46, 28, 8, 0.56)";
  _0x1c659e.lineWidth = _0x270873 * 1;
  _0x1c659e.beginPath();
  _0x1c659e.moveTo(_0x4ae6b1, _0x198e6f);
  _0x1c659e.lineTo(_0x550d3e, _0x444e88);
  _0x1c659e.moveTo(_0x54ab3a, _0x198e6f);
  _0x1c659e.lineTo(_0x3ddb76, _0x444e88);
  _0x1c659e.moveTo(_0x4ae6b1, _0x5949f2);
  _0x1c659e.lineTo(_0x550d3e, _0x58e9b3);
  _0x1c659e.moveTo(_0x54ab3a, _0x5949f2);
  _0x1c659e.lineTo(_0x3ddb76, _0x58e9b3);
  _0x1c659e.stroke();
  _0x1c659e.strokeStyle = "rgba(255, 248, 224, 0.72)";
  _0x1c659e.lineWidth = _0x270873 * 1.1;
  _0x1c659e.beginPath();
  _0x1c659e.moveTo(_0x4ae6b1, _0x5949f2);
  _0x1c659e.lineTo(_0x4ae6b1, _0x198e6f);
  _0x1c659e.lineTo(_0x54ab3a, _0x198e6f);
  _0x1c659e.stroke();
  zt(_0x1c659e, _0x4ae6b1, _0x198e6f, 1, 1, _0x5ed027, _0x270873);
  zt(_0x1c659e, _0x54ab3a, _0x198e6f, -1, 1, _0x5ed027, _0x270873);
  zt(_0x1c659e, _0x4ae6b1, _0x5949f2, 1, -1, _0x5ed027, _0x270873);
  zt(_0x1c659e, _0x54ab3a, _0x5949f2, -1, -1, _0x5ed027, _0x270873);
  ii(_0x1c659e, _0x4ae6b1, _0x198e6f, _0x54ab3a, _0x270873);
  ei(_0x1c659e, _0x4f7215, _0x198e6f, _0x5ed027, _0x270873);
  oo(_0x1c659e, _0x4ae6b1 + _0x270873 * 96, _0x54ab3a - _0x270873 * 74, _0x198e6f + _0x5ed027 * 0.3, 8, !1, _0x3974fe, _0x270873);
  oo(_0x1c659e, _0x4ae6b1 + _0x270873 * 78, _0x54ab3a - _0x270873 * 40, _0x58e9b3 + _0x5ed027 * 0.55, 6, !0, _0x3974fe, _0x270873, !0, _0x4f7215);
  ri(_0x1c659e, _0x54ab3a, _0x198e6f, _0x5ed027, _0x3974fe, _0x270873);
  ai(_0x1c659e, _0x4ae6b1, _0x5949f2, _0x5ed027, _0x270873);
  si(_0x1c659e, _0x4ae6b1 + _0x5ed027 * 0.5, _0x198e6f + _0x5ed027 * 0.5, _0x3974fe, _0x270873);
  const _0x15abfe = {
    x: _0x4ae6b1 - _0x270873 * 30,
    y: _0x198e6f + _0x270873 * 18,
    r: 9.5,
    spd: 0.7
  };
  const _0x5e26b0 = {
    x: _0x4ae6b1 - _0x270873 * 26,
    y: _0x5949f2 - _0x270873 * 36,
    r: 8.5,
    spd: -0.6
  };
  const _0x3f2064 = {
    x: _0x4f7215 - _0x1425d4 * 0.28,
    y: _0x198e6f - _0x270873 * 24,
    r: 10.5,
    spd: 0.5
  };
  const _0x580378 = {
    x: _0x4f7215 + _0x1425d4 * 0.28,
    y: _0x198e6f - _0x270873 * 22,
    r: 8,
    spd: -0.8
  };
  const _0x446acc = {
    x: _0x54ab3a + _0x270873 * 28,
    y: _0x50170e - _0x270873 * 30,
    r: 10,
    spd: 0.6
  };
  const _0x46ffde = {
    x: _0x4f7215 - _0x1425d4 * 0.3,
    y: _0x5949f2 + _0x270873 * 22,
    r: 9,
    spd: -0.5
  };
  let _0x867582 = [_0x15abfe, _0x5e26b0, _0x3f2064, _0x580378, _0x446acc, _0x46ffde];
  for (let _0x3a28cc = 0; _0x3a28cc < _0x867582.length; _0x3a28cc++) {
    let _0x2e9308 = _0x867582[_0x3a28cc];
    let _0x15c9cd = Math.sin(_0x3974fe * 1.4 + _0x3a28cc * 1.7) * 4.5 * _0x270873;
    let _0x3cf4ea = 0.55 + Math.sin(_0x3974fe * 2.2 + _0x3a28cc * 2.1) * 0.45;
    ni(_0x1c659e, _0x2e9308.x, _0x2e9308.y + _0x15c9cd, _0x2e9308.r * _0x270873, _0x3974fe * _0x2e9308.spd + _0x3a28cc, _0x3cf4ea, _0x270873);
  }
  li(_0x1c659e, _0x4f7215, (_0x5223fc + _0x58e9b3) * 0.5 + _0x270873 * 0.5, _0x270873);
  hi(_0x1c659e, _0x646ee7 - _0x270873 * 21, _0x5a0006 + _0x270873 * 21, _0x270873 * 18.5, _0x3974fe);
  _0x1c659e.restore();
}
var Ut = class {
  constructor(_0x5e8260, _0x3da21d, _0x441f4b, _0x4effbc, {
    reducedMotion: _0x5d1de1 = !1
  } = {}) {
    this.dialog = _0x5e8260;
    this.frame = _0x3da21d;
    this.img = _0x441f4b;
    this.canvas = _0x4effbc;
    this.ctx = _0x4effbc.getContext("2d");
    this.reducedMotion = _0x5d1de1;
    this.active = !1;
    this.startTime = 0;
    this.rafId = 0;
    this.lastMetrics = null;
    this.onResize = () => {
      if (this.active) {
        this.sync();
      }
    };
    this.onImageLoad = () => {
      if (this.active) {
        this.sync();
      }
    };
    window.addEventListener("resize", this.onResize);
    this.img.addEventListener("load", this.onImageLoad);
    if (typeof ResizeObserver == "function") {
      this.observer = new ResizeObserver(() => {
        if (this.active) {
          this.sync();
        }
      });
      this.observer.observe(this.img);
    } else {
      this.observer = null;
    }
  }
  currentTime() {
    if (this.startTime) {
      return (performance.now() - this.startTime) / 1000;
    } else {
      return 0;
    }
  }
  sync(_0x3062aa = this.currentTime()) {
    if (!this.ctx) {
      return !1;
    }
    let _0x91241c = this.img.offsetWidth;
    let _0x224a02 = this.img.offsetHeight;
    if (_0x91241c < 2 || _0x224a02 < 2) {
      return !1;
    }
    let _0x534400 = ti(_0x91241c, _0x224a02, window.innerWidth, window.innerHeight);
    let _0x16de1c = this.lastMetrics;
    let _0x2bb86b = Math.min(window.devicePixelRatio || 1, 3);
    let _0x15f747 = Math.round(_0x534400.canvasW * _0x2bb86b);
    let _0xd3067a = Math.round(_0x534400.canvasH * _0x2bb86b);
    if (!_0x16de1c || _0x16de1c.canvasW !== _0x534400.canvasW || _0x16de1c.canvasH !== _0x534400.canvasH || _0x16de1c.bleed !== _0x534400.bleed) {
      this.canvas.style.left = `${-_0x534400.bleed}px`;
      this.canvas.style.top = `${-_0x534400.bleed}px`;
      this.canvas.style.width = `${_0x534400.canvasW}px`;
      this.canvas.style.height = `${_0x534400.canvasH}px`;
    }
    if (!_0x16de1c || _0x16de1c.uScale !== _0x534400.uScale) {
      this.dialog.style.setProperty("--frame-scale", _0x534400.uScale.toFixed(4));
      this.dialog.style.setProperty("--frame-bottom-offset", `${_0x534400.bottomOffset.toFixed(2)}px`);
    }
    if (this.canvas.width !== _0x15f747 || this.canvas.height !== _0xd3067a) {
      this.canvas.width = _0x15f747;
      this.canvas.height = _0xd3067a;
    }
    this.lastMetrics = _0x534400;
    let _0xdbe0b0 = this.ctx;
    _0xdbe0b0.setTransform(_0x2bb86b, 0, 0, _0x2bb86b, 0, 0);
    _0xdbe0b0.globalAlpha = 1;
    _0xdbe0b0.globalCompositeOperation = "source-over";
    _0xdbe0b0.filter = "none";
    _0xdbe0b0.clearRect(0, 0, _0x534400.canvasW, _0x534400.canvasH);
    ci(_0xdbe0b0, _0x534400, _0x3062aa);
    return !0;
  }
  start() {
    this.active = !0;
    this.startTime = performance.now();
    this.sync(0);
    if (this.reducedMotion || this.rafId) {
      return;
    }
    let _0xbade4a = () => {
      if (!this.active || !this.dialog.open) {
        this.rafId = 0;
        return;
      }
      this.sync(this.currentTime());
      this.rafId = requestAnimationFrame(_0xbade4a);
    };
    this.rafId = requestAnimationFrame(_0xbade4a);
  }
  stop() {
    this.active = !1;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }
  dispose() {
    this.stop();
    window.removeEventListener("resize", this.onResize);
    this.img.removeEventListener("load", this.onImageLoad);
    this.observer?.disconnect();
    this.observer = null;
  }
};
async function no() {
  let _0x48ec05;
  try {
    _0x48ec05 = await import("../vendor/mediapipe/vision_bundle.mjs");
  } catch {
    throw new Error("未找到本地手势识别运行库（vendor/mediapipe），请联网后重新运行部署脚本以自动补全手势模型。");
  }
  let {
    FilesetResolver: _0x73c75e,
    HandLandmarker: _0x3805bd
  } = _0x48ec05;
  let _0x32e9ea;
  try {
    _0x32e9ea = await _0x73c75e.forVisionTasks("./vendor/mediapipe/wasm");
  } catch {
    throw new Error("本地手势 WASM 加载失败，请确认 vendor/mediapipe/wasm 目录完整或重新运行部署脚本。");
  }
  let _0x1429fa = {
    baseOptions: {
      modelAssetPath: "./public/models/hand_landmarker.task",
      delegate: "GPU"
    },
    runningMode: "VIDEO",
    numHands: 2,
    minHandDetectionConfidence: 0.5,
    minHandPresenceConfidence: 0.5,
    minTrackingConfidence: 0.5
  };
  try {
    return await _0x3805bd.createFromOptions(_0x32e9ea, _0x1429fa);
  } catch {
    _0x1429fa.baseOptions.delegate = "CPU";
    try {
      return await _0x3805bd.createFromOptions(_0x32e9ea, _0x1429fa);
    } catch {
      throw new Error("本地手势模型加载失败，请确认 public/models/hand_landmarker.task 已下载完整。");
    }
  }
}
async function so() {
  if (typeof Worker == "function" && typeof VideoFrame == "function" && typeof OffscreenCanvas == "function") {
    let _0x36ea92;
    try {
      _0x36ea92 = new Worker(new URL("./hand-worker.bundle.js", import.meta.url));
      let _0x25fa4d = null;
      let _0x3c34f4 = null;
      _0x36ea92.onmessage = ({
        data: _0x4779ad
      }) => {
        if (_0x4779ad.error) {
          _0x25fa4d?.reject(new Error(_0x4779ad.error));
        } else {
          _0x25fa4d?.resolve(_0x4779ad.result);
        }
        _0x25fa4d = null;
      };
      _0x36ea92.onerror = _0x4994d8 => {
        _0x3c34f4 = new Error(_0x4994d8.message || "后台识别不可用");
        _0x25fa4d?.reject(_0x3c34f4);
        _0x25fa4d = null;
      };
      let _0xb55124 = (_0x49178c, _0xa73850 = []) => new Promise((_0x8870b, _0x4dc99b) => {
        if (_0x3c34f4) {
          _0x4dc99b(_0x3c34f4);
          return;
        }
        const _0x164b9d = {
          resolve: _0x8870b,
          reject: _0x4dc99b
        };
        _0x25fa4d = _0x164b9d;
        try {
          _0x36ea92.postMessage(_0x49178c, _0xa73850);
        } catch (_0x10208b) {
          _0x25fa4d = null;
          _0x4dc99b(_0x10208b);
        }
      });
      await _0xb55124({
        type: "init"
      });
      return {
        async detect(_0x44eb6a, _0x11c132) {
          let _0x36da62 = new VideoFrame(_0x44eb6a, {
            timestamp: Math.round(_0x11c132 * 1000)
          });
          try {
            const _0x15d444 = {
              frame: _0x36da62,
              time: _0x11c132
            };
            return await _0xb55124(_0x15d444, [_0x36da62]);
          } finally {
            _0x36da62.close();
          }
        },
        close() {
          _0x36ea92.terminate();
        }
      };
    } catch {
      _0x36ea92?.terminate();
    }
  }
  let _0x50c4d3 = await no();
  return {
    detect: (_0x805213, _0xb6cda0) => _0x50c4d3.detectForVideo(_0x805213, _0xb6cda0),
    close: () => _0x50c4d3.close()
  };
}
var _fingerHintState = Object.create(null);
var _handSmoothState = Object.create(null);
function _hd2(_a, _b) {
  return Math.hypot(_a.x - _b.x, _a.y - _b.y);
}
function _snapHand(_key, _points, _worldPoints, _cx, _cy, _now) {
  _handSmoothState[_key] = {
    points: _points.map(function (_p) { return { x: _p.x, y: _p.y, z: _p.z }; }),
    worldPoints: _worldPoints.map(function (_p) { return { x: _p.x, y: _p.y, z: _p.z }; }),
    cx: _cx, cy: _cy, t: _now
  };
  return { points: _points, worldPoints: _worldPoints };
}
function smoothHand(_key, _points, _worldPoints) {
  if (!Array.isArray(_points) || _points.length !== 21 || !Array.isArray(_worldPoints) || _worldPoints.length !== 21) {
    return { points: _points, worldPoints: _worldPoints };
  }
  var _now = typeof performance !== "undefined" ? performance.now() : Date.now();
  var _palmW = _hd2(_points[5], _points[17]);
  if (!(_palmW > 0.000001)) {
    _palmW = _hd2(_points[0], _points[9]) || 0.12;
  }
  var _cx = (_points[0].x + _points[9].x) * 0.5;
  var _cy = (_points[0].y + _points[9].y) * 0.5;
  var _st = _handSmoothState[_key];
  if (!_st || _now - _st.t > 320 || _st.points.length !== 21) {
    return _snapHand(_key, _points, _worldPoints, _cx, _cy, _now);
  }
  var _move = Math.hypot(_cx - _st.cx, _cy - _st.cy) / _palmW;
  if (_move > 2.6) {
    return _snapHand(_key, _points, _worldPoints, _cx, _cy, _now);
  }
  var _alpha = 0.42 + _move * 1.35;
  if (_alpha > 0.9) _alpha = 0.9;
  if (_alpha < 0.42) _alpha = 0.42;
  var _sp = _st.points;
  var _swp = _st.worldPoints;
  var _outP = new Array(21);
  var _outW = new Array(21);
  for (var _i = 0; _i < 21; _i++) {
    var _cp = _points[_i];
    var _cwp = _worldPoints[_i];
    var _pw = _swp[_i] || _sp[_i];
    _outP[_i] = { x: _sp[_i].x + (_cp.x - _sp[_i].x) * _alpha, y: _sp[_i].y + (_cp.y - _sp[_i].y) * _alpha, z: _sp[_i].z + (_cp.z - _sp[_i].z) * _alpha };
    _outW[_i] = { x: _pw.x + (_cwp.x - _pw.x) * _alpha, y: _pw.y + (_cwp.y - _pw.y) * _alpha, z: _pw.z + (_cwp.z - _pw.z) * _alpha };
  }
  _st.points = _outP;
  _st.worldPoints = _outW;
  _st.cx = _cx;
  _st.cy = _cy;
  _st.t = _now;
  return { points: _outP, worldPoints: _outW };
}
var nt = (_0x437b2c, _0x32b32c) => Math.hypot(_0x437b2c.x - _0x32b32c.x, _0x437b2c.y - _0x32b32c.y, _0x437b2c.z - _0x32b32c.z);
function pe(_0x225902) {
  if (!Array.isArray(_0x225902) || _0x225902.length !== 21) {
    return !1;
  }
  for (let _0xaa613d of _0x225902) {
    if (!_0xaa613d || !Number.isFinite(_0xaa613d.x) || !Number.isFinite(_0xaa613d.y) || !Number.isFinite(_0xaa613d.z)) {
      return !1;
    }
  }
  return !0;
}
function ro(_0x54e2e2) {
  let _0x143fc0 = [];
  if (!Array.isArray(_0x54e2e2?.landmarks) || !Array.isArray(_0x54e2e2.worldLandmarks)) {
    return _0x143fc0;
  }
  for (let [_0x955a7c, _0x1cac73] of _0x54e2e2.landmarks.entries()) {
    let _0x4bccd0 = _0x54e2e2.worldLandmarks[_0x955a7c];
    if (pe(_0x1cac73) && pe(_0x4bccd0)) {
      _0x143fc0.push({
        points: _0x1cac73,
        worldPoints: _0x4bccd0,
        label: _0x54e2e2.handedness?.[_0x955a7c]?.[0]?.categoryName
      });
    }
  }
  return _0x143fc0;
}
function di(_0x24255e, _0x14ce53, _0x3aa4d1) {
  let _0x487752 = [_0x24255e.x - _0x14ce53.x, _0x24255e.y - _0x14ce53.y, _0x24255e.z - _0x14ce53.z];
  let _0x3003f9 = [_0x3aa4d1.x - _0x14ce53.x, _0x3aa4d1.y - _0x14ce53.y, _0x3aa4d1.z - _0x14ce53.z];
  let _0x1a51bf = Math.hypot(..._0x487752) * Math.hypot(..._0x3003f9);
  if (_0x1a51bf < 1e-9) {
    return 0;
  } else {
    return Math.acos(Math.max(-1, Math.min(1, _0x487752.reduce((_0x1c1c78, _0x3e36bb, _0x334b9d) => _0x1c1c78 + _0x3e36bb * _0x3003f9[_0x334b9d], 0) / _0x1a51bf))) * 180 / Math.PI;
  }
}
function ue(_0x2af694, _0x1daedf = 0.28, _sideKey = "default") {
  if (!pe(_0x2af694)) {
    return {
      gesture: "none",
      ratio: null
    };
  }
  let _0x3264cd = nt(_0x2af694[5], _0x2af694[17]);
  if (_0x3264cd < 0.000001) {
    return {
      gesture: "none",
      ratio: null
    };
  }
  let _0x2ac4ea = [5, 9, 13, 17];
  let _0x41a123 = _0x2ac4ea.map(_0x44b155 => di(_0x2af694[_0x44b155], _0x2af694[_0x44b155 + 1], _0x2af694[_0x44b155 + 3]));
  let _0x423f7d = _0x2ac4ea.map(_0x3e0765 => nt(_0x2af694[_0x3e0765 + 3], _0x2af694[0]) / Math.max(0.000001, nt(_0x2af694[_0x3e0765 + 1], _0x2af694[0])));
  let _prevExt = _fingerHintState[_sideKey] || [false, false, false, false];
  let _0x413013 = _0x41a123.map((_0x483968, _0x311ee2) => {
    let _up = _0x483968 > 150 && _0x423f7d[_0x311ee2] > 1.08;
    let _hold = _0x483968 > 122 && _0x423f7d[_0x311ee2] > 1.0;
    return _prevExt[_0x311ee2] ? _hold || _up : _up;
  });
  _fingerHintState[_sideKey] = _0x413013.slice();
  let _0x3ec7fc = nt(_0x2af694[4], _0x2af694[8]) / _0x3264cd;
  let _0x414b86 = _0x413013.filter(Boolean).length;
  if (_0x3ec7fc < _0x1daedf) {
    let _0x314d13 = nt(_0x2af694[8], _0x2af694[5]);
    let _0x2b4650 = Math.max(nt(_0x2af694[12], _0x2af694[9]), nt(_0x2af694[16], _0x2af694[13]));
    let _0x215b1e = _0x314d13 > _0x3264cd * 0.38 && _0x314d13 - _0x2b4650 > _0x3264cd * 0.22;
    const _0x3a5f83 = {
      gesture: "pinch",
      ratio: _0x3ec7fc
    };
    if (_0x414b86 >= 1 || _0x215b1e || nt(_0x2af694[8], _0x2af694[0]) > nt(_0x2af694[5], _0x2af694[0]) * 1.12) {
      return _0x3a5f83;
    }
  }
  if (_0x2ac4ea.every((_0x3ed046, _0x501bce) => _0x41a123[_0x501bce] > 120 && _0x423f7d[_0x501bce] > 1.06)) {
    let _0x4065d9 = _0x2af694[5];
    let _0x30f651 = _0x2af694[17];
    let _0x30c042 = _0x2af694[4];
    let _0x35c4e7 = ((_0x30c042.x - _0x4065d9.x) * (_0x4065d9.x - _0x30f651.x) + (_0x30c042.y - _0x4065d9.y) * (_0x4065d9.y - _0x30f651.y) + (_0x30c042.z - _0x4065d9.z) * (_0x4065d9.z - _0x30f651.z)) / (_0x3264cd * _0x3264cd);
    const _0x55a701 = {
      gesture: "open",
      ratio: _0x3ec7fc
    };
    const _0x1097d9 = {
      gesture: "four",
      ratio: _0x3ec7fc
    };
    const _0x224f4e = {
      gesture: "unknown",
      ratio: _0x3ec7fc
    };
    if (_0x35c4e7 > 0.25) {
      return _0x55a701;
    } else if (_0x414b86 === 4 && _0x35c4e7 < 0.08) {
      return _0x1097d9;
    } else {
      return _0x224f4e;
    }
  }
  const _0x37ea6f = {
    gesture: "point",
    ratio: _0x3ec7fc
  };
  if (_0x413013[0] && _0x414b86 === 1) {
    return _0x37ea6f;
  }
  if (_0x413013[0] && _0x413013[1]) {
    const _0x205167 = {
      gesture: "two",
      ratio: _0x3ec7fc
    };
    if (_0x414b86 === 2) {
      return _0x205167;
    }
    const _0x2120c2 = {
      gesture: "three",
      ratio: _0x3ec7fc
    };
    if (_0x413013[2] && _0x414b86 === 3) {
      return _0x2120c2;
    }
  }
  const _0x1c9539 = {
    gesture: "fist",
    ratio: _0x3ec7fc
  };
  const _0xc5c366 = {
    gesture: "unknown",
    ratio: _0x3ec7fc
  };
  if (_0x414b86 === 0) {
    return _0x1c9539;
  } else {
    return _0xc5c366;
  }
}
function ao(_0x47a003, _0x3f3e80, _0xf149e4, _0x15e8e2 = 0.28) {
  let _0x2e347d = (_0x15e3d3, _0x57d26b) => Math.hypot(_0x15e3d3.x - _0x57d26b.x, (_0x15e3d3.y - _0x57d26b.y) * _0xf149e4);
  let _0x56c9ed = null;
  if ([0, 4, 5, 8, 9, 17].every(_0xcf7bd4 => Number.isFinite(_0x3f3e80?.[_0xcf7bd4]?.x) && Number.isFinite(_0x3f3e80[_0xcf7bd4].y))) {
    let _0x27c7d2 = Math.max(_0x2e347d(_0x3f3e80[5], _0x3f3e80[17]), _0x2e347d(_0x3f3e80[0], _0x3f3e80[9]) * 0.8);
    if (_0x27c7d2 > 0.001) {
      _0x56c9ed = _0x2e347d(_0x3f3e80[4], _0x3f3e80[8]) / _0x27c7d2;
    }
  }
  let _0x444288 = _0x56c9ed !== null && _0x56c9ed < _0x15e8e2 * 0.8;
  return {
    ...ue(_0x47a003, _0x444288 ? _0x15e8e2 + 0.08 : _0x15e8e2, "左手"),
    screenRatio: _0x56c9ed
  };
}
var jt = class {
  constructor(_0xe92136 = 180) {
    this.holdMs = _0xe92136;
    this.reset();
  }
  reset() {
    this.candidate = "none";
    this.since = 0;
    this.value = "none";
    this.wasOpen = !1;
  }
  update(_0x47416, _0x3e3ee3) {
    if (_0x47416 === "none") {
      this.reset();
      return this.value;
    }
    if (_0x47416 !== this.candidate) {
      this.candidate = _0x47416;
      this.since = _0x3e3ee3;
    }
    let _0x278d57 = ["point", "two", "three", "four", "fist"].includes(_0x47416);
    let _0x4726a6 = this.wasOpen && _0x278d57 ? Math.max(360, this.holdMs) : this.holdMs;
    if (_0x3e3ee3 - this.since >= _0x4726a6) {
      this.value = _0x47416;
      if (_0x47416 !== "unknown") {
        this.wasOpen = _0x47416 === "open";
      }
    }
    return this.value;
  }
};
var fi = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [0, 17], [17, 18], [18, 19], [19, 20]].map(([_0x3b4b5c, _0x28b186]) => ({
  start: _0x3b4b5c,
  end: _0x28b186
}));
var v = _0x5413e3 => document.getElementById(_0x5413e3);
var Y = v("video");
var O = v("overlay");
var U = O?.getContext("2d");
var Vt = v("skeleton");
var ye = v("preview");
var Xt = v("placeholder");
var Nt = new Gt();
var ho = new Bt();
var Yt = new jt();
var kt;
var me;
var lt;
var xe;
var ge = !1;
var Ee = -1;
var Me = 0;
var $t = 0;
var _t = 0;
var Q = 0;
var be = !1;
var wt = v("camera-inset");
var we = v("show-camera");
var lo = v("camera-scale");
function Zt() {
  if (wt) {
    wt.hidden = !Y.srcObject || !we.checked;
  }
}
we?.addEventListener("change", Zt);
v("hide-camera")?.addEventListener("click", () => {
  we.checked = !1;
  Zt();
  v("settings-toggle").focus();
});
lo?.addEventListener("input", () => wt.style.setProperty("--camera-width", lo.value + "px"));
function co() {
  let _0x4bf2d2 = Y.videoWidth;
  let _0x21527e = Y.videoHeight;
  if (!!O && !!_0x4bf2d2 && !!_0x21527e) {
    O.width = _0x4bf2d2;
    O.height = _0x21527e;
    if (ye) {
      ye.style.aspectRatio = _0x4bf2d2 + "/" + _0x21527e;
    }
  }
}
Y.addEventListener("resize", co);
var Te = {
  point: "一指",
  two: "两指",
  three: "三指",
  four: "四指",
  joined: "双手合十",
  spread: "双手展开",
  none: "未检测到手",
  unknown: "调整手势",
  open: "张掌",
  fist: "握拳",
  pinch: "捏合"
};
var Pe = {
  point: "一指 · 圣诞树",
  two: "两指 · 星光云",
  three: "三指 · 圣诞花环",
  four: "四指 · 爱心",
  joined: "双手合十 · 收拢星云",
  spread: "双掌展开 · 拉开星云",
  none: "等待手部入画",
  unknown: "调整手势",
  open: "右掌张开 · 星光散开",
  fist: "握拳 · 星光归树",
  pinch: "左手捏合 · 查看照片"
};
var Ce = {
  point: "只伸食指选圣诞树。",
  two: "伸出食指和中指选星光云。",
  three: "再伸出无名指选圣诞花环。",
  four: "四指伸直、拇指收在掌内选爱心。",
  joined: "掌心相对合十，星云收拢归树。",
  spread: "星光正在旋转散开。",
  none: "把一只手放进画面，保持指尖完整可见。",
  unknown: "掌心朝向镜头，保持动作片刻。",
  open: "张掌已识别。试试收拢手指握拳。",
  fist: "握拳已识别。试试只伸食指选圣诞树。",
  pinch: "左手捏住展示照片，松开两指让照片归位。"
};
function at(_0x2727eb, _0x44d96c = !1) {
  v("status").textContent = _0x2727eb;
  v("status").classList.toggle("error", _0x44d96c);
  if (_0x44d96c) {
    window.dispatchEvent(new Event("camera-error"));
  }
}
Te.edgeHold = "双掌到达边缘";
Pe.open = "右手五指张开 · 移动星云";
Ce.open = "保持五指张开，上下左右滑动手掌，星云会跟着移动。";
Pe.edgeHold = "星云已展开 · 星尘缓缓流动";
Ce.edgeHold = "停留时星尘会继续漂流，双掌靠近可逐渐收拢。";
function fo(_0x59dd21, _0x5cbb7a) {
  v("gesture").textContent = Te[_0x59dd21];
  v("hint").textContent = Ce[_0x59dd21];
  v("ratio").textContent = _0x5cbb7a === null ? "—" : _0x5cbb7a.toFixed(2);
  v("meter").style.width = _0x5cbb7a === null ? "0%" : `${Math.min(100, _0x5cbb7a * 100)}%`;
  document.querySelectorAll("[data-gesture]").forEach(_0x40d3f5 => {
    let _0x3c33cc = _0x40d3f5.dataset.gesture === _0x59dd21;
    _0x40d3f5.classList.toggle("active", _0x3c33cc);
  });
}
async function ve(_0x28a5a6) {
  let _0x13acad = _0x28a5a6 || v("camera").value;
  let _0x39fb90 = (await navigator.mediaDevices.enumerateDevices()).filter(_0x2fe241 => _0x2fe241.kind === "videoinput");
  v("camera").replaceChildren(new Option("自动选择摄像头", ""));
  _0x39fb90.forEach((_0x159a1c, _0x4013b6) => v("camera").add(new Option(_0x159a1c.label || `摄像头 ${_0x4013b6 + 1}`, _0x159a1c.deviceId)));
  if (_0x39fb90.some(_0x141e66 => _0x141e66.deviceId === _0x13acad)) {
    v("camera").value = _0x13acad;
  } else if (!_0x13acad) {
    let _0x2e1503 = _0x39fb90.find(_0x246280 => /pocket|osmo|dji/i.test(_0x246280.label));
    if (_0x2e1503) {
      v("camera").value = _0x2e1503.deviceId;
    }
  }
}
async function pi() {
  if (!kt) {
    at("正在加载本地手势模型，首次启动请稍候…");
    me ??= so().finally(() => {
      me = null;
    });
    kt = await me;
  }
}
function gt() {
  Q++;
  ge = !1;
  cancelAnimationFrame(xe);
  if (lt) {
    lt.getTracks().forEach(_0x54c3a2 => _0x54c3a2.stop());
    lt = null;
  }
  Y.srcObject = null;
  U?.clearRect(0, 0, O.width, O.height);
  Yt.reset();
  Nt.reset();
  ho.reset();
  fo("none", null);
  Zt();
  v("start").disabled = !1;
  v("camera").disabled = !1;
  v("start").textContent = v("settings-toggle") ? "开启手势" : "开启摄像头";
  if (Xt) {
    Xt.hidden = false;
  }
  v("stop").disabled = !0;
  v("fps").textContent = "— 次 / 秒";
  v("device").textContent = "未连接";
  if (v("connection")) {
    v("connection").textContent = "未连接";
  }
  window.dispatchEvent(new CustomEvent("hand-frame", {
    detail: {
      gesture: "none",
      action: "none",
      photoEdge: "release"
    }
  }));
}
function ui(_0x27cd49) {
  return {
    NotAllowedError: "摄像头权限未开启。请在浏览器地址栏允许摄像头访问后重试。",
    NotFoundError: "没有找到摄像头。请确认电脑摄像头已连接并开启。",
    NotReadableError: "无法读取摄像头。请关闭 Windows「相机」、会议软件或其他占用相机的页面。",
    OverconstrainedError: "选中的摄像头已不可用，请刷新列表后重新选择。"
  }[_0x27cd49.name] || `启动失败：${_0x27cd49.message || "请检查本地模型文件是否完整，并刷新重试。"}`;
}
async function po() {
  gt();
  let _0x236de1 = Q;
  v("start").disabled = !0;
  v("start").textContent = "正在开启…";
  v("camera").disabled = !0;
  v("stop").disabled = !1;
  try {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error("请通过本地地址 http://127.0.0.1 在 Chrome 或 Edge 浏览器中打开。");
    }
    at("请允许摄像头访问…");
    let _0x5d1b89 = v("camera").value;
    let _0x9b95c5 = await navigator.mediaDevices.getUserMedia({
      audio: !1,
      video: {
        ...(_0x5d1b89 ? {
          deviceId: {
            exact: _0x5d1b89
          }
        } : {}),
        width: {
          ideal: 640
        },
        height: {
          ideal: 360
        },
        frameRate: {
          ideal: 30
        }
      }
    });
    if (Q !== _0x236de1) {
      _0x9b95c5.getTracks().forEach(_0x506a39 => _0x506a39.stop());
      return;
    }
    lt = _0x9b95c5;
    let _0x3c2429 = lt.getVideoTracks()[0];
    const _0x1dc7ee = {
      once: !0
    };
    _0x3c2429.addEventListener("ended", () => {
      if (Q === _0x236de1) {
        gt();
        at("摄像头已断开，请重新连接并开启。", true);
      }
    }, _0x1dc7ee);
    Y.srcObject = lt;
    await Y.play();
    if (Q !== _0x236de1) {
      return;
    }
    Zt();
    ve(_0x3c2429.getSettings().deviceId).catch(() => {});
    v("device").textContent = `${_0x3c2429.label} · ${Y.videoWidth} × ${Y.videoHeight}`;
    co();
    if (Xt) {
      Xt.hidden = true;
    }
    if (v("connection")) {
      v("connection").textContent = "摄像头已开启";
    }
    try {
      await pi();
    } catch (_0x142a3e) {
      if (Q === _0x236de1) {
        at("摄像头可用，手势识别未就绪。" + _0x142a3e.message, true);
      }
      return;
    }
    if (Q !== _0x236de1) {
      return;
    }
    Ee = -1;
    Me = 0;
    $t = performance.now();
    _t = 0;
    ge = !0;
    if (v("connection")) {
      v("connection").textContent = "已连接";
    }
    at("左手捏住看照片，松开归位。右手从食指起伸出一至四指，直接选择形态。");
    xe = requestAnimationFrame(uo);
  } catch (_0x5b3098) {
    if (Q === _0x236de1) {
      gt();
      at(ui(_0x5b3098), true);
    }
  } finally {
    if (Q === _0x236de1) {
      v("start").disabled = false;
      v("camera").disabled = false;
      v("start").textContent = v("settings-toggle") ? "开启手势" : "重新开启";
    }
  }
}
function mi(_0x9bc392, _0x36e73f) {
  if (!U || !Vt?.checked || wt?.hidden || !O.clientWidth || !O.clientHeight) {
    return;
  }
  let _0x7454ba = Math.max(O.width / O.clientWidth, O.height / O.clientHeight);
  U.strokeStyle = _0x36e73f === "右手" ? "#dfc17c" : "#79e9cc";
  U.lineWidth = _0x7454ba * 1.5;
  U.save();
  U.translate(_0x9bc392[0].x * O.width, _0x9bc392[0].y * O.height);
  if (wt || ye?.classList.contains("mirror")) {
    U.scale(-1, 1);
  }
  U.fillStyle = U.strokeStyle;
  U.font = `${_0x7454ba * 12}px sans-serif`;
  U.fillText(_0x36e73f, 0, 0);
  U.restore();
  for (let _0x3c20ae of fi) {
    let _0x3fec77 = _0x9bc392[_0x3c20ae.start];
    let _0x17536d = _0x9bc392[_0x3c20ae.end];
    U.beginPath();
    U.moveTo(_0x3fec77.x * O.width, _0x3fec77.y * O.height);
    U.lineTo(_0x17536d.x * O.width, _0x17536d.y * O.height);
    U.stroke();
  }
  _0x9bc392.forEach((_0x11bf74, _0x11ae21) => {
    U.fillStyle = _0x11ae21 === 4 || _0x11ae21 === 8 ? "#ffb9a4" : "#d5f4d7";
    U.beginPath();
    U.arc(_0x11bf74.x * O.width, _0x11bf74.y * O.height, _0x7454ba * 2, 0, Math.PI * 2);
    U.fill();
  });
}
async function uo(_0x18d944) {
  if (!ge) {
    return;
  }
  let _0x464ae8 = Q;
  try {
    if (!be && Y.readyState >= 2 && Y.currentTime !== Ee && _0x18d944 - Me >= 33) {
      Ee = Y.currentTime;
      Me = _0x18d944;
      let _0x4ab3db;
      be = !0;
      try {
        _0x4ab3db = await kt.detect(Y, _0x18d944);
      } finally {
        be = !1;
      }
      if (Q !== _0x464ae8) {
        return;
      }
      if (Vt?.checked && !wt?.hidden) {
        U?.clearRect(0, 0, O.width, O.height);
      }
      let _0x1b4c00 = Number(v("threshold").value);
      let _0x8e2ebb = Y.videoHeight / Y.videoWidth;
      let _0x30d7a1 = ro(_0x4ab3db).map(({
        points: _0x518015,
        worldPoints: _0x1afed6,
        label: _0x2cd55b
      }) => {
        let _0x18218 = v("swap-hands")?.checked ? _0x2cd55b === "Left" ? "Right" : _0x2cd55b === "Right" ? "Left" : _0x2cd55b : _0x2cd55b;
        let _0x5bebb5 = _0x18218 === "Left" ? "右手" : _0x18218 === "Right" ? "左手" : "未知";
        let _sm = smoothHand(_0x5bebb5, _0x518015, _0x1afed6);
        let _smPts = _sm.points;
        let _smWpts = _sm.worldPoints;
        mi(_smPts, _0x5bebb5);
        let _0x3628e3 = _0x5bebb5 === "左手" ? ao(_smWpts, _smPts, _0x8e2ebb, _0x1b4c00) : ue(_smWpts, _0x1b4c00, _0x5bebb5);
        const _0x142855 = {
          side: _0x5bebb5,
          points: _smPts,
          worldPoints: _smWpts,
          ..._0x3628e3
        };
        return _0x142855;
      });
      let {
        action: _0x57b70b,
        gap: _0x35c759,
        startGap: _0xe666b7
      } = ho.update(_0x30d7a1, _0x8e2ebb, _0x18d944);
      let _0x4f089e = _0x57b70b === "spread" && _0x30d7a1.length === 2 ? (re(_0x30d7a1[0].points, _0x8e2ebb) + re(_0x30d7a1[1].points, _0x8e2ebb)) / 2 : null;
      let _0x5d9781 = _0x30d7a1.find(_0x3bf432 => _0x3bf432.side === "左手") || (_0x30d7a1.length === 1 ? _0x30d7a1[0] : undefined);
      let _0x30c840 = _0x30d7a1.find(_0x8bb877 => _0x8bb877.side === "右手") || (_0x30d7a1.length === 1 ? _0x30d7a1[0] : undefined);
      let _0x10cdde = Nt.update(_0x5d9781, _0x18d944, _0x1b4c00, _0x57b70b);
      let _0x2d7771 = Nt.held || _0x10cdde === "release";
      if (_0x2d7771) {
        Yt.reset();
      }
      let _0xec7e2d = _0x2d7771 ? "pinch" : Yt.update(_0x57b70b, _0x18d944);
      let _0x5b0028 = _0x57b70b === "pinch" ? _0x5d9781 : Object.hasOwn(xt, _0x57b70b) ? _0x30c840 : _0x30d7a1[0];
      fo(_0xec7e2d, _0x5b0028?.ratio ?? null);
      v("device").textContent = lt.getVideoTracks()[0].label + " · " + _0x30d7a1.length + " 只手 " + _0x30d7a1.map(_0x2bfd8c => _0x2bfd8c.side + " " + Te[_0x2bfd8c.gesture]).join(" / ");
      let _0x53bb54 = v("connection");
      if (_0x53bb54) {
        let _0x38913c = Nt.held ? v("photo-dialog")?.open ? "左手捏住 · 照片展示" : "左手捏住 · 已识别" : Pe[_0xec7e2d] || "调整手势";
        if (_0x53bb54.textContent !== _0x38913c) {
          _0x53bb54.textContent = _0x38913c;
        }
      }
      let _0x380476 = _0x30d7a1.length === 1 && _0x30c840 && _0x57b70b === "open" && !_0x2d7771 ? _0x30c840.points[9] : null;
      const _0x4b4859 = {
        gesture: _0xec7e2d,
        gap: _0x35c759,
        startGap: _0xe666b7,
        palmSize: _0x4f089e,
        action: _0x2d7771 ? "pinch" : _0x57b70b,
        photoEdge: _0x10cdde,
        rightOpen: _0x30c840?.gesture === "open",
        palm: _0x380476
      };
      const _0xf1fa0a = {
        detail: _0x4b4859
      };
      window.dispatchEvent(new CustomEvent("hand-frame", _0xf1fa0a));
      _t++;
      if (_0x18d944 - $t >= 1000) {
        v("fps").textContent = `${Math.round(_t * 1000 / (_0x18d944 - $t))} 次 / 秒`;
        _t = 0;
        $t = _0x18d944;
      }
    }
    xe = requestAnimationFrame(uo);
  } catch (_0xc89536) {
    if (Q !== _0x464ae8) {
      return;
    }
    kt?.close();
    kt = null;
    gt();
    at(`识别暂停：${_0xc89536.message}。请重新开启。`, !0);
  }
}
v("start").addEventListener("click", po);
v("stop").addEventListener("click", () => {
  gt();
  at("摄像头已停止，画面和识别均已关闭。");
});
v("camera").addEventListener("change", () => {
  if (lt) {
    po();
  }
});
v("mirror")?.addEventListener("change", () => {
  v("preview").classList.toggle("mirror", v("mirror").checked);
});
Vt?.addEventListener("change", () => {
  if (!Vt.checked) {
    U?.clearRect(0, 0, O.width, O.height);
  }
});
v("threshold").addEventListener("input", () => {
  v("threshold-value").value = Number(v("threshold").value).toFixed(2);
  Yt.reset();
});
window.addEventListener("pagehide", gt);
if (navigator.mediaDevices) {
  ve().catch(() => {});
  navigator.mediaDevices.addEventListener("devicechange", () => ve().catch(() => {}));
}
var R = _0x4aa959 => document.getElementById(_0x4aa959);
var W = R("photo-dialog");
R("creator-credit").textContent = "抖音汽修二班瞳说 · 免费分享，禁止倒卖";
const _0x2818dc = {
  ...xt
};
var Re = new Ft();
var w;
var Jt = null;
var ht = -1;
var Kt = "none";
var Et = -1;
var ct = !1;
var Qt = !1;
var ke = {
  tree: ["THE CHRISTMAS TREE", "让美好，缓缓聚成一树星光"],
  cloud: ["A SKY FULL OF MEMORIES", "每一颗星，都记得一段温柔"],
  ring: ["THE CHRISTMAS WREATH", "把祝福，一圈圈编成温柔"],
  heart: ["ALL THE LOVE WE KEEP", "把心意，悄悄藏进星光"]
};
var mo = _0x2818dc;
function ut(_0x473468, _0x3b622f) {
  Re.reset();
  w.setShape(_0x473468, _0x3b622f);
  document.querySelectorAll("[data-shape]").forEach(_0x38cb98 => {
    _0x38cb98.classList.toggle("selected", _0x38cb98.dataset.shape === _0x473468);
    _0x38cb98.setAttribute("aria-pressed", String(_0x38cb98.dataset.shape === _0x473468));
  });
  R("shape-label").textContent = ke[_0x473468][0];
  R("shape-description").textContent = ke[_0x473468][1];
  R("photo-pick-hint").textContent = "点击照片球";
}
var _ = null;
var Ht = null;
var Tt = -Infinity;
var mt = 0;
var te = 0;
var bt = 0;
var Ct = [];
function Fe() {
  return Ct.filter(_0x2aa245 => _0x2aa245 < w.visiblePhotoCount);
}
function He(_0x137243, _0x3e65e7) {
  let _0x3a41d4 = w.screenPhoto(_0x137243);
  if (!_0x3a41d4 || w.reduced) {
    return null;
  }
  let _0x8cf7fa = W.getBoundingClientRect();
  let _0x155481 = Number.isFinite(_0x3a41d4.x) && Number.isFinite(_0x3a41d4.y) && _0x3a41d4.z >= -1 && _0x3a41d4.z <= 1;
  let _0x970f0b = _0x155481 ? Math.max(0, Math.min(innerWidth, _0x3a41d4.x)) : innerWidth / 2;
  let _0x4e5752 = _0x155481 ? Math.max(0, Math.min(innerHeight, _0x3a41d4.y)) : innerHeight * 0.82;
  let _0x4c7fe9 = _0x970f0b - _0x8cf7fa.left - _0x8cf7fa.width / 2;
  let _0x4ea5b2 = _0x4e5752 - _0x8cf7fa.top - _0x8cf7fa.height / 2;
  let _0x4179f5 = Math.min(_0x8cf7fa.width, _0x8cf7fa.height);
  let _0x398028 = "circle(" + _0x4179f5 / 2 + "px at center)";
  let _0x1daa3d = "circle(" + (Math.hypot(_0x8cf7fa.width, _0x8cf7fa.height) / 2 + 150) + "px at center)";
  let _0x3f2817 = Math.min(110, Math.max(48, Math.hypot(_0x4c7fe9, _0x4ea5b2) * 0.22));
  let _0x586742 = _0x4c7fe9 < 0 ? -22 : 22;
  let _0x3e0597 = [{
    offset: 0,
    transform: `translate(${_0x4c7fe9}px,${_0x4ea5b2}px) scale(${30 / _0x4179f5}) rotate(${_0x586742}deg)`,
    clipPath: _0x398028,
    borderRadius: "50%"
  }, {
    offset: 0.32,
    transform: `translate(${_0x4c7fe9 * 0.48}px,${_0x4ea5b2 * 0.48 - _0x3f2817}px) scale(.18) rotate(${-_0x586742}deg)`,
    clipPath: _0x398028,
    borderRadius: "50%"
  }, {
    offset: 0.6,
    transform: "translate(0,-14px) scale(.34) rotate(4deg)",
    clipPath: _0x398028,
    borderRadius: "50%"
  }, {
    offset: 0.86,
    transform: "translate(0,2px) scale(1.025) rotate(-1deg)",
    clipPath: _0x1daa3d,
    borderRadius: "12px"
  }, {
    offset: 1,
    transform: "translate(0,0) scale(1) rotate(0deg)",
    clipPath: _0x1daa3d,
    borderRadius: "12px"
  }];
  if (_0x3e65e7) {
    _0x3e0597.reverse();
    for (let _0x3c052d of _0x3e0597) {
      _0x3c052d.offset = 1 - _0x3c052d.offset;
    }
  }
  let _0x241b8f = _0x3e65e7 ? 580 : 900;
  let _0x5a5dd1 = W.animate(_0x3e0597, {
    duration: _0x241b8f,
    easing: "cubic-bezier(.32,.05,.24,1)",
    fill: "both"
  });
  if (!_0x3e65e7) {
    const _0x4cd8c3 = {
      duration: _0x241b8f,
      easing: "ease-out"
    };
    let _0x4e5e8a = W.querySelector(".photo-glass").animate([{
      offset: 0,
      opacity: 0,
      backgroundPosition: "100% 0"
    }, {
      offset: 0.34,
      opacity: 0,
      backgroundPosition: "100% 0"
    }, {
      offset: 0.63,
      opacity: 0.85,
      backgroundPosition: "52% 0"
    }, {
      offset: 1,
      opacity: 0,
      backgroundPosition: "0% 0"
    }], _0x4cd8c3);
    _0x5a5dd1.finished.catch(() => _0x4e5e8a.cancel());
  }
  let _0x300b73 = document.createElement("div");
  _0x300b73.className = "photo-flight-trail";
  _0x300b73.setAttribute("aria-hidden", "true");
  _0x300b73.popover = "manual";
  W.append(_0x300b73);
  if (typeof _0x300b73.showPopover != "function") {
    _0x300b73.remove();
    return _0x5a5dd1;
  }
  _0x300b73.showPopover();
  let _0x5a7c43 = 0;
  let _0x3503f5 = null;
  let _0x116af0 = !1;
  function _0xcabeab(_0x3a44fc, _0x53eec9, _0x4bcc90, _0xe1e098, _0x291150 = !1) {
    let _0x19c8c6 = document.createElement("i");
    _0x19c8c6.style.left = _0x3a44fc + "px";
    _0x19c8c6.style.top = _0x53eec9 + "px";
    _0x19c8c6.style.setProperty("--dx", _0x4bcc90 + "px");
    _0x19c8c6.style.setProperty("--dy", _0xe1e098 + "px");
    _0x19c8c6.style.setProperty("--life", 0.45 + Math.random() * 0.4 + "s");
    if (_0x291150) {
      _0x19c8c6.className = "bright";
    }
    _0x300b73.append(_0x19c8c6);
    _0x19c8c6.onanimationend = () => _0x19c8c6.remove();
  }
  function _0x355a77() {
    if (_0x5a5dd1.playState !== "running") {
      return;
    }
    let _0x39f7c5 = Number(_0x5a5dd1.currentTime) / _0x241b8f;
    let _0x1acd15 = W.getBoundingClientRect();
    let _0x2f3035 = _0x1acd15.left + _0x1acd15.width / 2;
    let _0x4deb08 = _0x1acd15.top + _0x1acd15.height / 2;
    let _0x4ff98a = _0x3503f5 ? Math.hypot(_0x2f3035 - _0x3503f5.x, _0x4deb08 - _0x3503f5.y) : 0;
    if (_0x3e65e7 || _0x39f7c5 < 0.62) {
      let _0x219634 = Math.min(24, Math.max(1, Math.ceil(_0x4ff98a / 5)));
      for (let _0x197c0e = 0; _0x197c0e < _0x219634; _0x197c0e++) {
        let _0x3d284a = (_0x197c0e + 0.5) / _0x219634;
        _0xcabeab(_0x3503f5 ? _0x3503f5.x + (_0x2f3035 - _0x3503f5.x) * _0x3d284a : _0x2f3035, _0x3503f5 ? _0x3503f5.y + (_0x4deb08 - _0x3503f5.y) * _0x3d284a : _0x4deb08, (Math.random() - 0.5) * 35, 12 + Math.random() * 30, _0x197c0e % 7 === 0);
      }
    }
    if (!_0x116af0 && _0x39f7c5 > (_0x3e65e7 ? 0.94 : 0.61)) {
      _0x116af0 = !0;
      let _0x277139 = document.createElement("span");
      _0x277139.className = "photo-arrival-ring";
      _0x277139.style.left = _0x2f3035 + "px";
      _0x277139.style.top = _0x4deb08 + "px";
      _0x300b73.append(_0x277139);
      _0x277139.onanimationend = () => _0x277139.remove();
      for (let _0x35bc65 = 0; _0x35bc65 < 40; _0x35bc65++) {
        let _0x44ab20 = _0x35bc65 * Math.PI * 2 / 40;
        let _0x3aaa42 = 40 + Math.random() * 100;
        _0xcabeab(_0x2f3035, _0x4deb08, Math.cos(_0x44ab20) * _0x3aaa42, Math.sin(_0x44ab20) * _0x3aaa42, _0x35bc65 % 6 === 0);
      }
    }
    const _0x580c33 = {
      x: _0x2f3035,
      y: _0x4deb08
    };
    _0x3503f5 = _0x580c33;
    _0x5a7c43 = requestAnimationFrame(_0x355a77);
  }
  _0x5a7c43 = requestAnimationFrame(_0x355a77);
  let _0x24e4f6 = () => {
    cancelAnimationFrame(_0x5a7c43);
    _0x300b73.remove();
  };
  _0x5a5dd1.finished.then(() => {
    cancelAnimationFrame(_0x5a7c43);
    setTimeout(() => _0x300b73.remove(), 900);
  }, _0x24e4f6);
  return _0x5a5dd1;
}
function Ae() {
  if (w.visiblePhotoCount) {
    if (_) {
      _.nextPinch = !0;
      return;
    }
    yt(Oe(w.visiblePhotoCount, Et), !0);
  }
}
async function yt(_0x1a6693, _0x57d494 = !1) {
  let _0x541564 = w.visiblePhotoCount;
  if (!_0x541564 || _) {
    return;
  }
  let _0x33d821 = (_0x1a6693 + _0x541564) % _0x541564;
  let _0x4edc09 = Fe()[_0x33d821];
  let _0x1ffd01 = w.photos[_0x4edc09];
  let _0x122174 = {
    animation: null
  };
  _ = _0x122174;
  try {
    let _0x3354e5 = new Image();
    _0x3354e5.src = _0x1ffd01.url;
    await _0x3354e5.decode().catch(() => {});
    if (_ !== _0x122174) {
      return;
    }
    if (W.open && ht >= 0) {
      _0x122174.animation = He(w.selected, !0);
      await _0x122174.animation?.finished;
      if (_ !== _0x122174) {
        return;
      }
      _0x122174.animation?.cancel();
    }
    ht = _0x33d821;
    w.selected = _0x4edc09;
    R("large-photo").src = _0x1ffd01.url;
    R("photo-title").textContent = _0x1ffd01.title;
    R("photo-index").textContent = `${_0x33d821 + 1} / ${_0x541564}`;
    if (!W.open) {
      W.showModal();
    }
    Jt?.start();
    if (_0x57d494) {
      Et = _0x33d821;
    }
    w.photoRipple(_0x4edc09);
    _0x122174.arriving = !0;
    _0x122174.animation = He(_0x4edc09, !1);
    await _0x122174.animation?.finished;
  } catch (_0x36e989) {
    if (_0x36e989.name !== "AbortError") {
      console.error(_0x36e989);
    }
  } finally {
    if (_ === _0x122174) {
      _0x122174.animation?.cancel();
      _ = null;
      if (_0x122174.nextPinch && ct) {
        Ae();
      }
    }
  }
}
function Rt() {
  ct = !1;
  _?.animation?.cancel();
  _ = null;
  Jt?.stop();
  if (W.open) {
    W.close();
  }
  w.selected = -1;
  ht = -1;
}
async function Pt() {
  ct = !1;
  if (_?.closing) {
    _.nextPinch = !1;
    return;
  }
  if (!W.open || ht < 0) {
    Rt();
    return;
  }
  let _0x4e9331 = _;
  let _0x306148 = {
    closing: !0,
    animation: _0x4e9331?.animation
  };
  _ = _0x306148;
  try {
    _0x306148.animation = _e(_0x4e9331, () => He(w.selected, !0));
    await _0x306148.animation?.finished;
  } catch (_0x1d938d) {
    if (_0x1d938d.name !== "AbortError") {
      console.error(_0x1d938d);
    }
  } finally {
    if (_ === _0x306148) {
      let _0x483d05 = _0x306148.nextPinch && ct;
      Rt();
      if (_0x483d05) {
        ct = true;
        Ae();
      }
    }
  }
}
function yo() {
  let _0x197693 = R("photo-shortcuts");
  if (!_0x197693) {
    _0x197693 = document.createElement("div");
    _0x197693.id = "photo-shortcuts";
    _0x197693.setAttribute("aria-label", "照片快捷查看");
    R("photo-status").after(_0x197693);
  }
  _0x197693.replaceChildren();
  let _0x5db8db = R("photo-order-list");
  _0x5db8db.replaceChildren();
  let _0x4efec5 = Fe();
  for (let [_0x211273, _0x3a3453] of _0x4efec5.entries()) {
    let _0x3a7d41 = w.photos[_0x3a3453];
    let _0x561033 = document.createElement("button");
    _0x561033.setAttribute("aria-label", `查看照片 ${_0x211273 + 1}：${_0x3a7d41.title}`);
    let _0x791e57 = document.createElement("img");
    _0x791e57.src = _0x3a7d41.url;
    _0x791e57.alt = "";
    _0x561033.append(_0x791e57);
    _0x561033.addEventListener("click", () => yt(_0x211273));
    _0x197693.append(_0x561033);
    let _0xcd57fb = document.createElement("li");
    let _0x4c8af8 = document.createElement("span");
    let _0x23033a = document.createElement("select");
    _0x4c8af8.textContent = _0x3a7d41.title;
    _0x23033a.dataset.slot = String(_0x3a3453);
    _0x23033a.setAttribute("aria-label", `调整第 ${_0x211273 + 1} 张「${_0x3a7d41.title}」的位置`);
    for (let [_0x3f6c3e, _0x35d5f3] of _0x4efec5.entries()) {
      _0x23033a.add(new Option(`第 ${_0x3f6c3e + 1} 位`, String(_0x35d5f3)));
    }
    _0x23033a.value = String(_0x3a3453);
    _0x23033a.disabled = _0x4efec5.length < 2;
    _0x23033a.addEventListener("change", () => {
      if (_ || W.open) {
        Rt();
      }
      We(Ct, _0x3a3453, Number(_0x23033a.value));
      Et = -1;
      yo();
      _0x5db8db.querySelector(`select[data-slot="${_0x3a3453}"]`).focus();
    });
    _0xcd57fb.append(_0x791e57.cloneNode(), _0x4c8af8, _0x23033a);
    _0x5db8db.append(_0xcd57fb);
  }
}
function Le() {
  let _0x30f85d = w.lighting.photoCount;
  if (_ || W.open) {
    Rt();
  }
  w.hovered = -1;
  if (Et >= _0x30f85d) {
    Et = -1;
  }
  for (let _0x289f65 = w.photos.length; _0x289f65 < _0x30f85d; _0x289f65++) {
    let _0x5ec8e0 = Qe[_0x289f65];
    let _0x23d308 = Je(_0x5ec8e0, _0x289f65);
    let _0x357e81 = new _0xdba1e2.CanvasTexture(_0x23d308);
    _0x357e81.colorSpace = _0xdba1e2.SRGBColorSpace;
    w.addPhoto({
      url: _0x23d308.toDataURL("image/png"),
      title: _0x5ec8e0.title,
      texture: _0x357e81
    });
  }
  for (let _0x18b019 = Ct.length; _0x18b019 < w.photos.length; _0x18b019++) {
    Ct.push(_0x18b019);
  }
  yo();
  if (mt) {
    let _0x346336 = _0x30f85d > mt ? `，另有 ${_0x30f85d - mt} 张示例卡片` : "";
    let _0x4a82f5 = te ? ` · ${te} 张未导入` : "";
    R("photo-status").textContent = `已导入 ${mt} 张照片，展示 ${Math.min(_0x30f85d, mt)} 张${_0x346336}${_0x4a82f5}。刷新后需重新选择照片。`;
  } else if (bt) {
    let _0x112df0 = _0x30f85d > bt ? `，另有 ${_0x30f85d - bt} 张示例卡片` : "";
    R("photo-status").textContent = `已预装 ${bt} 张专属照片，展示 ${Math.min(_0x30f85d, bt)} 张${_0x112df0}，也可随时点「放入我的照片」临时替换。`;
  }
}
async function bi(_0x10f068) {
  if (Qt) {
    return;
  }
  Qt = !0;
  R("photos").disabled = !0;
  let _0x353d0b = [..._0x10f068].filter(_0x40f94d => ["image/jpeg", "image/png", "image/webp"].includes(_0x40f94d.type) && _0x40f94d.size <= 26214400).slice(0, At);
  if (!_0x353d0b.length) {
    R("photo-status").textContent = "请选择 JPG、PNG 或 WebP，每张不超过 25 MB。";
    Qt = !1;
    R("photos").disabled = !1;
    return;
  }
  let _0x40f597 = [];
  let _0x1d1696 = _0x10f068.length - _0x353d0b.length;
  R("photo-status").textContent = "正在把照片放进星光里…";
  for (let _0x10fb31 of _0x353d0b) {
    let _0x521594;
    try {
      _0x521594 = await createImageBitmap(_0x10fb31);
      let _0x455cd4 = Math.min(1, 1800 / Math.max(_0x521594.width, _0x521594.height));
      let _0x2fd5bc = document.createElement("canvas");
      _0x2fd5bc.width = Math.max(1, Math.round(_0x521594.width * _0x455cd4));
      _0x2fd5bc.height = Math.max(1, Math.round(_0x521594.height * _0x455cd4));
      _0x2fd5bc.getContext("2d").drawImage(_0x521594, 0, 0, _0x2fd5bc.width, _0x2fd5bc.height);
      let _0x315d4e = _0x2fd5bc.toDataURL("image/jpeg", 0.9);
      let _0x1f17c0 = document.createElement("canvas");
      _0x1f17c0.width = _0x1f17c0.height = 512;
      let _0xfeab77 = _0x1f17c0.getContext("2d");
      let _0x4af7ed = Math.min(_0x2fd5bc.width, _0x2fd5bc.height);
      _0xfeab77.drawImage(_0x2fd5bc, (_0x2fd5bc.width - _0x4af7ed) / 2, (_0x2fd5bc.height - _0x4af7ed) / 2, _0x4af7ed, _0x4af7ed, 0, 0, 512, 512);
      let _0x4c8949 = new _0xdba1e2.CanvasTexture(_0x1f17c0);
      _0x4c8949.colorSpace = _0xdba1e2.SRGBColorSpace;
      _0x40f597.push({
        url: _0x315d4e,
        title: _0x10fb31.name,
        texture: _0x4c8949
      });
    } catch {
      _0x1d1696++;
    } finally {
      _0x521594?.close();
    }
  }
  if (_0x40f597.length) {
    Rt();
    w.clearPhotos();
    Ct.length = 0;
    Et = -1;
    bt = 0;
    mt = _0x40f597.length;
    te = _0x1d1696;
    _0x40f597.forEach(_0x321270 => w.addPhoto(_0x321270));
    Le();
  } else {
    R("photo-status").textContent = "未能读取图片，请换一组照片重试。";
  }
  Qt = !1;
  R("photos").disabled = !1;
  R("photos").value = "";
}
function bo(_0x3befd5, _0x359006) {
  if (!_0x3befd5 || typeof _0x359006 != "string") {
    return;
  }
  let _0x2c8f53 = _0x359006.split("\n");
  let _0x332682 = [];
  _0x2c8f53.forEach((_0x1685a7, _0x5a8c7c) => {
    if (_0x5a8c7c > 0) {
      _0x332682.push(document.createElement("br"));
    }
    _0x332682.push(document.createTextNode(_0x1685a7));
  });
  _0x3befd5.replaceChildren(..._0x332682);
}
function yi(_0x1e138f) {
  if (!_0x1e138f || typeof _0x1e138f != "object") {
    return;
  }
  if (typeof _0x1e138f.pageTitle == "string" && _0x1e138f.pageTitle.trim()) {
    document.title = _0x1e138f.pageTitle;
  }
  let _0x22661f = document.querySelector(".brand > span");
  if (_0x22661f && (_0x1e138f.brandTitle || _0x1e138f.brandSubtitle)) {
    let _0x4a850c = _0x22661f.querySelector("small");
    let _0x1d0113 = typeof _0x1e138f.brandTitle == "string" && _0x1e138f.brandTitle ? _0x1e138f.brandTitle : _0x22661f.firstChild?.textContent || "拾光圣诞";
    let _0x56f2bb = typeof _0x1e138f.brandSubtitle == "string" && _0x1e138f.brandSubtitle ? _0x1e138f.brandSubtitle : _0x4a850c?.textContent || "A LITTLE CHRISTMAS MAGIC";
    let _0xca3ab = document.createElement("small");
    _0xca3ab.textContent = _0x56f2bb;
    _0x22661f.replaceChildren(document.createTextNode(_0x1d0113), _0xca3ab);
  }
  if (typeof _0x1e138f.edition == "string" && _0x1e138f.edition) {
    let _0x442431 = document.querySelector(".intro .edition");
    if (_0x442431) {
      _0x442431.textContent = _0x1e138f.edition;
    }
  }
  if (typeof _0x1e138f.headline == "string" && _0x1e138f.headline) {
    bo(document.querySelector(".intro h1"), _0x1e138f.headline);
  }
  if (typeof _0x1e138f.subtitle == "string" && _0x1e138f.subtitle) {
    bo(document.querySelector(".intro > p"), _0x1e138f.subtitle);
  }
  if (typeof _0x1e138f.footerTagline == "string" && _0x1e138f.footerTagline) {
    let _0x83e8da = document.querySelector(".footer-tagline");
    if (_0x83e8da) {
      _0x83e8da.textContent = _0x1e138f.footerTagline;
    }
  }
}
async function Ei(_0x6371c2, _0x3eedfd) {
  let _0x57a519;
  try {
    _0x57a519 = await createImageBitmap(_0x6371c2);
    let _0x5e78d5 = Math.min(1, 1800 / Math.max(_0x57a519.width, _0x57a519.height));
    let _0x5f007f = document.createElement("canvas");
    _0x5f007f.width = Math.max(1, Math.round(_0x57a519.width * _0x5e78d5));
    _0x5f007f.height = Math.max(1, Math.round(_0x57a519.height * _0x5e78d5));
    _0x5f007f.getContext("2d").drawImage(_0x57a519, 0, 0, _0x5f007f.width, _0x5f007f.height);
    let _0x44e6d2 = _0x5f007f.toDataURL("image/jpeg", 0.9);
    let _0x5bf981 = document.createElement("canvas");
    _0x5bf981.width = _0x5bf981.height = 512;
    let _0x5407af = _0x5bf981.getContext("2d");
    let _0x492a98 = Math.min(_0x5f007f.width, _0x5f007f.height);
    _0x5407af.drawImage(_0x5f007f, (_0x5f007f.width - _0x492a98) / 2, (_0x5f007f.height - _0x492a98) / 2, _0x492a98, _0x492a98, 0, 0, 512, 512);
    let _0xdb8121 = new _0xdba1e2.CanvasTexture(_0x5bf981);
    _0xdb8121.colorSpace = _0xdba1e2.SRGBColorSpace;
    return {
      url: _0x44e6d2,
      title: _0x3eedfd,
      texture: _0xdb8121
    };
  } finally {
    _0x57a519?.close();
  }
}
async function Mi(_0x9723dc) {
  let _0x56ff23 = _0x9723dc.filter(_0xc833ca => _0xc833ca && typeof _0xc833ca.src == "string").slice(0, At);
  if (!_0x56ff23.length) {
    return;
  }
  let _0x5df904 = [];
  for (let _0x271536 of _0x56ff23) {
    try {
      let _0x4b4be6 = await fetch(_0x271536.src, {
        cache: "no-store"
      });
      if (!_0x4b4be6.ok) {
        continue;
      }
      let _0x446072 = await _0x4b4be6.blob();
      _0x5df904.push(await Ei(_0x446072, typeof _0x271536.title == "string" && _0x271536.title ? _0x271536.title : "圣诞回忆"));
    } catch {}
  }
  if (_0x5df904.length) {
    Rt();
    w.clearPhotos();
    Ct.length = 0;
    Et = -1;
    mt = 0;
    te = 0;
    bt = _0x5df904.length;
    _0x5df904.forEach(_0x305314 => w.addPhoto(_0x305314));
    Le();
  }
}
async function vi() {
  let _0x63358d = {};
  try {
    let _0x444eda = await fetch("./custom-config.json", {
      cache: "no-store"
    });
    if (_0x444eda.ok) {
      let _0x4b11ac = await _0x444eda.json();
      if (_0x4b11ac && typeof _0x4b11ac == "object") {
        _0x63358d = _0x4b11ac;
      }
    }
  } catch {}
  yi(_0x63358d);
  try {
    let _0x2abe0a = function (_0x7f5aa2) {
      for (let _0x4a4fce of _0x5f62cd) {
        let _0x43e889 = _0x4a4fce === _0x7f5aa2;
        R(_0x4a4fce.getAttribute("aria-controls")).hidden = !_0x43e889;
        _0x4a4fce.setAttribute("aria-expanded", String(_0x43e889));
      }
    };
    const _0x1c2c0f = {
      theme: _0x63358d.theme
    };
    w = new St(R("scene"), _0x1c2c0f);
    Jt = new Ut(W, W.querySelector(".photo-frame"), R("large-photo"), R("christmas-frame-canvas"), {
      reducedMotion: w.reduced
    });
    let _0x5762f = new Dt();
    let _0x29170e = R("lighting-controls");
    let _0x5f62cd = [R("guide-toggle"), R("settings-toggle")];
    for (let _0x444c41 of _0x5f62cd) {
      _0x444c41.addEventListener("click", () => _0x2abe0a(_0x444c41.getAttribute("aria-expanded") === "true" ? null : _0x444c41));
    }
    window.addEventListener("camera-error", () => {
      _0x2abe0a(R("settings-toggle"));
      R("status").scrollIntoView({
        block: "nearest"
      });
    });
    document.addEventListener("keydown", _0xdd1a24 => {
      if (_0xdd1a24.key !== "Escape" || W.open) {
        return;
      }
      let _0x2e4fba = _0x5f62cd.find(_0x208c67 => _0x208c67.getAttribute("aria-expanded") === "true");
      if (_0x2e4fba) {
        _0x2abe0a(null);
        _0x2e4fba.focus();
      }
    });
    w.onSettle = _0x176580 => _0x5762f.play(_0x176580);
    Ne(_0x29170e, _0x1b5ef7 => {
      let _0x3dcab1 = w.lighting.photoCount !== _0x1b5ef7.photoCount || !w.photos.length;
      w.setLighting(_0x1b5ef7);
      if (_0x3dcab1) {
        Le();
      }
      _0x5762f.setEnabled(_0x1b5ef7.bellSound);
    }, _0x63358d.lighting || null, _0x63358d.configVersion || null);
    if (Array.isArray(_0x63358d.photos) && _0x63358d.photos.length) {
      await Mi(_0x63358d.photos);
    }
    if (typeof _0x63358d.defaultShape == "string" && Object.hasOwn(ke, _0x63358d.defaultShape) && _0x63358d.defaultShape !== "tree") {
      ut(_0x63358d.defaultShape);
    }
    let _0x165074 = () => _0x5762f.unlock();
    window.addEventListener("pointerdown", _0x165074);
    window.addEventListener("keydown", _0x165074);
    _0x29170e.addEventListener("change", _0x2148e6 => {
      if (_0x2148e6.target.name === "bellSound") {
        _0x165074();
      }
    });
    R("loading").hidden = !0;
    document.querySelectorAll("[data-shape]").forEach(_0x15a19d => _0x15a19d.addEventListener("click", () => ut(_0x15a19d.dataset.shape)));
    R("photos").addEventListener("change", _0x1e334d => bi(_0x1e334d.target.files));
    document.querySelector(".upload-button").addEventListener("keydown", _0x57175b => {
      if (_0x57175b.key === "Enter" || _0x57175b.key === " ") {
        _0x57175b.preventDefault();
        R("photos").click();
      }
    });
    R("close-photo").addEventListener("click", Pt);
    W.querySelector(".photo-frame").addEventListener("click", () => {
      if (document.fullscreenElement) {
        Pt();
      }
    });
    W.addEventListener("cancel", _0x15bcfe => {
      _0x15bcfe.preventDefault();
      Pt();
    });
    W.addEventListener("click", _0x14c802 => {
      if (_0x14c802.target === W) {
        let _0x669f9c = W.getBoundingClientRect();
        if (_0x14c802.clientX < _0x669f9c.left || _0x14c802.clientX > _0x669f9c.right || _0x14c802.clientY < _0x669f9c.top || _0x14c802.clientY > _0x669f9c.bottom) {
          Pt();
        }
      }
    });
    R("previous-photo").addEventListener("click", () => yt(ht - 1));
    R("next-photo").addEventListener("click", () => yt(ht + 1));
    document.addEventListener("keydown", _0x94d79a => {
      if (W.open && _0x94d79a.key === "ArrowRight") {
        yt(ht + 1);
      }
      if (W.open && _0x94d79a.key === "ArrowLeft") {
        yt(ht - 1);
      }
    });
    let _0x216d93 = null;
    R("scene").addEventListener("pointerdown", _0x3acaac => {
      const _0x13fa14 = {
        x: _0x3acaac.clientX,
        y: _0x3acaac.clientY
      };
      _0x216d93 = _0x13fa14;
    });
    R("scene").addEventListener("pointermove", _0xc5b6c4 => {
      let _0x5740b5 = w.pick(_0xc5b6c4.clientX, _0xc5b6c4.clientY);
      R("scene").style.cursor = _0x5740b5 >= 0 ? "pointer" : "grab";
    });
    R("scene").addEventListener("pointerup", _0x25af1a => {
      if (_0x216d93 && Math.hypot(_0x25af1a.clientX - _0x216d93.x, _0x25af1a.clientY - _0x216d93.y) < 8) {
        let _0x3acd1e = w.pick(_0x25af1a.clientX, _0x25af1a.clientY);
        if (_0x3acd1e >= 0) {
          yt(Fe().indexOf(_0x3acd1e));
        }
      }
      _0x216d93 = null;
    });
    R("motion").textContent = w.autoRotate ? "暂停自转" : "开启自转";
    R("motion").addEventListener("click", () => {
      w.autoRotate = !w.autoRotate;
      R("motion").textContent = w.autoRotate ? "暂停自转" : "开启自转";
    });
    R("quality").addEventListener("change", () => w.setQuality(R("quality").value === "low"));
    R("fullscreen").addEventListener("click", async () => {
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        } else {
          await document.documentElement.requestFullscreen();
        }
      } catch {
        R("photo-status").textContent = "当前浏览器不支持全屏，可以在 Edge 或 Chrome 中体验。";
      }
    });
    window.addEventListener("hand-frame", ({
      detail: {
        gesture: _0x6f8d50,
        gap: _0x3524fd,
        startGap: _0x49991c,
        palmSize: _0x1d42ba,
        action: _0x3c6cf2,
        photoEdge: _0x52b35f,
        rightOpen: _0xcaed03,
        palm: _0x2fb758
      }
    }) => {
      if (_0x52b35f === "release" && ct) {
        Pt();
      }
      if (_0x52b35f === "press") {
        ct = true;
        Ae();
      }
      let _0x211fa3 = _0x3c6cf2 === _0x6f8d50 ? _0x6f8d50 : "none";
      let _0x10e1f6 = _0x52b35f || ct || _?.closing;
      let _0x28a307 = performance.now();
      if (_0xcaed03 && (_0x10e1f6 || Number.isFinite(Tt))) {
        Tt = _0x28a307;
      } else if (!_0xcaed03 && _0x28a307 - Tt > 250) {
        Tt = -Infinity;
      }
      if (_0x211fa3 !== "open" || _0x10e1f6 || Number.isFinite(Tt) || Ht) {
        w.movePalm(null);
      }
      if (_0x10e1f6) {
        if (_0x211fa3 !== "none" && _0x211fa3 !== "unknown" && _0x211fa3 !== "pinch") {
          Ht = _0x211fa3;
        }
        Kt = "none";
        return;
      }
      if (Ht) {
        if (_0x3c6cf2 === Ht || _0x3c6cf2 !== _0x6f8d50) {
          return;
        }
        Ht = null;
      }
      if (_0x211fa3 !== "spread" && _0x211fa3 !== "none" && _0x211fa3 !== "unknown") {
        Re.reset();
      }
      if (Object.hasOwn(mo, _0x211fa3)) {
        let _0x472f19 = mo[_0x211fa3];
        if (Kt !== _0x211fa3 && (w.shape !== _0x472f19 || w.immersive || w.palmCloud)) {
          ut(_0x472f19);
        }
      } else if (_0x211fa3 === "fist" || _0x211fa3 === "joined") {
        if (W.open || _) {
          Pt();
        }
        if (w.shape !== "tree") {
          ut("tree", _0x211fa3 === "joined");
        }
      } else if (_0x211fa3 === "open" && !Number.isFinite(Tt)) {
        if (!w.palmCloud) {
          ut("cloud", "openPalm");
        }
        w.movePalm(_0x2fb758, _0x28a307);
      } else if (_0x211fa3 === "edgeHold" && Kt !== "edgeHold") {
        if (!w.immersive || w.shape !== "cloud") {
          ut("cloud", true);
        }
        w.edgeHeld = !0;
        w.spreadTarget = 1;
      } else if (_0x211fa3 === "spread" && Number.isFinite(_0x3524fd) && Number.isFinite(_0x49991c)) {
        let {
          spread: _0x4cf753,
          speed: _0x4cf75d
        } = Re.update(_0x3524fd, performance.now(), _0x1d42ba, _0x49991c);
        if (_0x4cf753 > 0.002 || w.immersive) {
          if (!w.immersive) {
            ut("cloud", true);
          }
          w.edgeHeld = false;
          w.spreadTarget = _0x4cf753;
          if (!w.reduced) {
            w.spin = Math.max(w.spin, Math.min(2, _0x4cf75d * 1.15));
          }
        }
      }
      Kt = _0x6f8d50;
    });
    window.addEventListener("pagehide", () => {
      Jt?.dispose();
      _0x5762f.dispose();
      w.dispose();
    }, {
      once: !0
    });
  } catch (_0xc6631b) {
    R("loading").textContent = `场景启动失败：${_0xc6631b.message}。请使用支持 WebGL 的 Edge 或 Chrome。`;
  }
}
vi();