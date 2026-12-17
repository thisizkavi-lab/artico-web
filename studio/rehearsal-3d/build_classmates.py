#!/usr/bin/env python3
"""
Artico Rehearsal Studio — 4 Sculpted Pixar-Style Half-Body 3D Classmates Builder (v4 Final)
Runs headless in Blender 5.2+ with MPFB2 (CC0 public domain MakeHuman meshes).

Generates 4 appealing, face-to-face Pixar-style classroom rehearsal partners:
  - hana  (East Asian Female, warm porcelain-peach, sleek espresso C-curl bob, ochre knit sweater + cream collar)
  - clara (Caucasian Female, sunlit warm peach, chestnut soft shoulder waves, cozy sage mock-neck sweater)
  - ken   (East Asian Male, clean-shaven, warm golden-tan, sleek dark comma-part cut, olive crew sweater + white tee trim)
  - liam  (Caucasian Male, clean-shaven, warm fair-peach, warm chestnut modern swept cut, navy sweater + chambray collar)
"""

import math
import os
import sys
import argparse
import bpy
import bmesh
import numpy as np
from mathutils import Vector, Matrix, Euler

from bl_ext.blender_org.mpfb.services.humanservice import HumanService
from bl_ext.blender_org.mpfb.services.targetservice import TargetService


MPFB_DATA = "/Users/kavi/Library/Application Support/Blender/5.2/extensions/blender_org/mpfb/data"
MPFB_USER = "/Users/kavi/Library/Application Support/Blender/5.2/extensions/.user/blender_org/mpfb/data"


def srgb_to_lin_scalar(c):
    c = max(0.0, min(1.0, float(c)))
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def srgb_to_lin(rgb):
    return tuple(srgb_to_lin_scalar(c) for c in rgb)


def hex_to_srgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) / 255.0 for i in (0, 2, 4))


CHARACTERS = {
    "hana": {
        "display": "Hana",
        "race_expr": "asian",
        "gender": "female",
        "macro": {
            "gender": 0.0,
            "age": 0.23,
            "muscle": 0.32,
            "weight": 0.42,
            "proportions": 0.50,
            "height": 0.44,
            "cupsize": 0.34,
            "firmness": 0.65,
            "race": {"asian": 0.96, "caucasian": 0.04, "african": 0.0},
        },
        "sculpt": {
            "head-scale-horiz-incr": 0.13,
            "head-scale-vert-incr": 0.11,
            "head-scale-depth-incr": 0.09,
            "head-oval": 0.38,
            "l-eye-scale-incr": 0.52,
            "r-eye-scale-incr": 0.52,
            "l-eye-height2-incr": 0.40,
            "r-eye-height2-incr": 0.40,
            "l-eye-height1-incr": 0.22,
            "r-eye-height1-incr": 0.22,
            "l-eye-bag-decr": 0.85,
            "r-eye-bag-decr": 0.85,
            "l-eye-corner2-up": 0.22,
            "r-eye-corner2-up": 0.22,
            "nose-scale-depth-decr": 0.32,
            "nose-point-up": 0.34,
            "nose-point-width-decr": 0.32,
            "nose-nostrils-width-decr": 0.36,
            "nose-hump-decr": 0.60,
            "nose-curve-concave": 0.32,
            "l-cheek-volume-incr": 0.24,
            "r-cheek-volume-incr": 0.24,
            "l-cheek-inner-incr": 0.16,
            "r-cheek-inner-incr": 0.16,
            "chin-height-decr": 0.22,
            "chin-width-decr": 0.30,
            "chin-jaw-drop-decr": 0.20,
            "mouth-angles-up": 0.22,
            "mouth-lowerlip-height-decr": 0.18,
            "mouth-cupidsbow-incr": 0.26,
            "mouth-scale-horiz-decr": 0.14,
            "l-ear-wing-decr": 0.42,
            "r-ear-wing-decr": 0.42,
            "l-ear-scale-decr": 0.20,
            "r-ear-scale-decr": 0.20,
            "neck-scale-horiz-decr": 0.18,
            "neck-scale-depth-decr": 0.14,
        },
        "skin": {
            "base": hex_to_srgb("#f2c4a3"),
            "blush": hex_to_srgb("#e67c6e"),
            "lip": hex_to_srgb("#ce6562"),
            "lid_shade": hex_to_srgb("#9e6c5c"),
            "ear_warm": hex_to_srgb("#e6987e"),
            "blush_strength": 0.36,
            "lip_strength": 0.62,
        },
        "eye": {
            "iris_dark": hex_to_srgb("#180c06"),
            "iris_mid": hex_to_srgb("#3e2010"),
            "iris_glow": hex_to_srgb("#784422"),
            "iris_radius": 0.146,
            "pupil_radius": 0.064,
        },
        "hair_style": "hana_bob",
        "hair_color": hex_to_srgb("#281d18"),
        "brow_color": hex_to_srgb("#2c1f19"),
        "brow_height": 0.0054,
        "brow_arch": 0.0034,
        "lash_height": 0.0026,
        "outfit": {
            "style": "crew_over_tee",
            "primary": hex_to_srgb("#cc8a38"),     # warm golden-ochre cozy knit sweater
            "secondary": hex_to_srgb("#f6f0e4"),   # crisp warm cream tee collar trim
            "cuff": hex_to_srgb("#b87a2e"),
            "roughness": 0.89,
        },
    },
    "clara": {
        "display": "Clara",
        "race_expr": "caucasian",
        "gender": "female",
        "macro": {
            "gender": 0.0,
            "age": 0.24,
            "muscle": 0.34,
            "weight": 0.43,
            "proportions": 0.50,
            "height": 0.49,
            "cupsize": 0.36,
            "firmness": 0.65,
            "race": {"asian": 0.0, "caucasian": 1.0, "african": 0.0},
        },
        "sculpt": {
            "head-scale-horiz-incr": 0.12,
            "head-scale-vert-incr": 0.11,
            "head-scale-depth-incr": 0.09,
            "head-oval": 0.30,
            "l-eye-scale-incr": 0.56,
            "r-eye-scale-incr": 0.56,
            "l-eye-height2-incr": 0.44,
            "r-eye-height2-incr": 0.44,
            "l-eye-height1-incr": 0.24,
            "r-eye-height1-incr": 0.24,
            "l-eye-bag-decr": 0.85,
            "r-eye-bag-decr": 0.85,
            "l-eye-corner2-up": 0.18,
            "r-eye-corner2-up": 0.18,
            "nose-scale-depth-decr": 0.28,
            "nose-point-up": 0.44,
            "nose-point-width-decr": 0.34,
            "nose-nostrils-width-decr": 0.34,
            "nose-hump-decr": 0.65,
            "nose-curve-concave": 0.42,
            "l-cheek-volume-incr": 0.24,
            "r-cheek-volume-incr": 0.24,
            "l-cheek-bones-incr": 0.18,
            "r-cheek-bones-incr": 0.18,
            "chin-height-decr": 0.20,
            "chin-width-decr": 0.26,
            "chin-jaw-drop-decr": 0.18,
            "mouth-angles-up": 0.24,
            "mouth-lowerlip-height-decr": 0.15,
            "mouth-cupidsbow-incr": 0.28,
            "mouth-scale-horiz-decr": 0.10,
            "l-ear-wing-decr": 0.42,
            "r-ear-wing-decr": 0.42,
            "l-ear-scale-decr": 0.20,
            "r-ear-scale-decr": 0.20,
            "neck-scale-horiz-decr": 0.16,
            "neck-scale-depth-decr": 0.12,
        },
        "skin": {
            "base": hex_to_srgb("#f4c6aa"),
            "blush": hex_to_srgb("#e87b70"),
            "lip": hex_to_srgb("#ce6468"),
            "lid_shade": hex_to_srgb("#a37262"),
            "ear_warm": hex_to_srgb("#e89583"),
            "blush_strength": 0.38,
            "lip_strength": 0.65,
        },
        "eye": {
            "iris_dark": hex_to_srgb("#143034"),
            "iris_mid": hex_to_srgb("#2e6b69"),
            "iris_glow": hex_to_srgb("#66b09d"),
            "iris_radius": 0.146,
            "pupil_radius": 0.062,
        },
        "hair_style": "clara_waves",
        "hair_color": hex_to_srgb("#7e4527"),
        "brow_color": hex_to_srgb("#5c331d"),
        "brow_height": 0.0054,
        "brow_arch": 0.0040,
        "lash_height": 0.0026,
        "outfit": {
            "style": "mockneck_sweater",
            "primary": hex_to_srgb("#5b7c69"),     # cozy sage-eucalyptus ribbed sweater
            "secondary": hex_to_srgb("#4c6a59"),   # deeper ribbed mock-neck collar
            "cuff": hex_to_srgb("#4c6a59"),
            "roughness": 0.90,
        },
    },
    "ken": {
        "display": "Ken",
        "race_expr": "asian",
        "gender": "male",
        "macro": {
            "gender": 1.0,
            "age": 0.24,
            "muscle": 0.45,
            "weight": 0.45,
            "proportions": 0.50,
            "height": 0.55,
            "cupsize": 0.0,
            "firmness": 0.50,
            "race": {"asian": 0.96, "caucasian": 0.04, "african": 0.0},
        },
        "sculpt": {
            "head-scale-horiz-incr": 0.09,
            "head-scale-vert-incr": 0.08,
            "head-scale-depth-incr": 0.07,
            "l-eye-scale-incr": 0.42,
            "r-eye-scale-incr": 0.42,
            "l-eye-height2-incr": 0.32,
            "r-eye-height2-incr": 0.32,
            "l-eye-bag-decr": 0.85,
            "r-eye-bag-decr": 0.85,
            "l-eye-corner2-up": 0.14,
            "r-eye-corner2-up": 0.14,
            "nose-scale-depth-decr": 0.22,
            "nose-nostrils-width-decr": 0.26,
            "nose-hump-decr": 0.50,
            "nose-point-up": 0.16,
            "l-cheek-volume-incr": 0.14,
            "r-cheek-volume-incr": 0.14,
            "chin-width-decr": 0.18,
            "chin-jaw-drop-decr": 0.15,
            "chin-height-decr": 0.12,
            "mouth-angles-up": 0.22,
            "mouth-lowerlip-height-decr": 0.12,
            "l-ear-wing-decr": 0.36,
            "r-ear-wing-decr": 0.36,
            "l-ear-scale-decr": 0.16,
            "r-ear-scale-decr": 0.16,
        },
        "skin": {
            "base": hex_to_srgb("#e6b68f"),
            "blush": hex_to_srgb("#d98067"),
            "lip": hex_to_srgb("#bd7163"),
            "lid_shade": hex_to_srgb("#8c6551"),
            "ear_warm": hex_to_srgb("#db8f74"),
            "blush_strength": 0.24,
            "lip_strength": 0.46,
        },
        "eye": {
            "iris_dark": hex_to_srgb("#140b06"),
            "iris_mid": hex_to_srgb("#331b0e"),
            "iris_glow": hex_to_srgb("#663a1e"),
            "iris_radius": 0.140,
            "pupil_radius": 0.060,
        },
        "hair_style": "ken_comma",
        "hair_color": hex_to_srgb("#1f1d20"),
        "brow_color": hex_to_srgb("#1f1b1d"),
        "brow_height": 0.0070,
        "brow_arch": 0.0018,
        "lash_height": 0.0018,
        "outfit": {
            "style": "crew_over_tee",
            "primary": hex_to_srgb("#4a6152"),     # minimalist warm olive-slate crew knit sweater
            "secondary": hex_to_srgb("#f4f1ea"),   # crisp off-white inner tee collar rim!
            "cuff": hex_to_srgb("#3e5345"),
            "roughness": 0.87,
        },
    },
    "liam": {
        "display": "Liam",
        "race_expr": "caucasian",
        "gender": "male",
        "macro": {
            "gender": 1.0,
            "age": 0.25,
            "muscle": 0.47,
            "weight": 0.46,
            "proportions": 0.50,
            "height": 0.59,
            "cupsize": 0.0,
            "firmness": 0.50,
            "race": {"asian": 0.0, "caucasian": 1.0, "african": 0.0},
        },
        "sculpt": {
            "head-scale-horiz-incr": 0.09,
            "head-scale-vert-incr": 0.08,
            "head-scale-depth-incr": 0.07,
            "l-eye-scale-incr": 0.44,
            "r-eye-scale-incr": 0.44,
            "l-eye-height2-incr": 0.34,
            "r-eye-height2-incr": 0.34,
            "l-eye-bag-decr": 0.85,
            "r-eye-bag-decr": 0.85,
            "l-eye-corner2-up": 0.10,
            "r-eye-corner2-up": 0.10,
            "nose-scale-depth-decr": 0.20,
            "nose-nostrils-width-decr": 0.24,
            "nose-hump-decr": 0.55,
            "nose-point-up": 0.20,
            "l-cheek-volume-incr": 0.14,
            "r-cheek-volume-incr": 0.14,
            "chin-width-decr": 0.14,
            "chin-height-decr": 0.12,
            "chin-jaw-drop-decr": 0.12,
            "mouth-angles-up": 0.24,
            "mouth-lowerlip-height-decr": 0.12,
            "l-ear-wing-decr": 0.36,
            "r-ear-wing-decr": 0.36,
            "l-ear-scale-decr": 0.16,
            "r-ear-scale-decr": 0.16,
        },
        "skin": {
            "base": hex_to_srgb("#ecbc9f"),
            "blush": hex_to_srgb("#de7e6f"),
            "lip": hex_to_srgb("#c46f64"),
            "lid_shade": hex_to_srgb("#946a58"),
            "ear_warm": hex_to_srgb("#e0917c"),
            "blush_strength": 0.26,
            "lip_strength": 0.48,
        },
        "eye": {
            "iris_dark": hex_to_srgb("#142844"),
            "iris_mid": hex_to_srgb("#305e94"),
            "iris_glow": hex_to_srgb("#6ca5d9"),
            "iris_radius": 0.142,
            "pupil_radius": 0.058,
        },
        "hair_style": "liam_quiff",
        "hair_color": hex_to_srgb("#634128"),
        "brow_color": hex_to_srgb("#4a301e"),
        "brow_height": 0.0070,
        "brow_arch": 0.0022,
        "lash_height": 0.0018,
        "outfit": {
            "style": "crew_over_tee",
            "primary": hex_to_srgb("#324764"),     # warm slate-navy knit crew sweater
            "secondary": hex_to_srgb("#dce7f2"),   # crisp light chambray inner collar rim
            "cuff": hex_to_srgb("#293b54"),
            "roughness": 0.89,
        },
    },
}


EXPRESSION_RECIPES = {
    "viseme_sil": {},
    "viseme_PP": {"mouth-compression": 0.80, "mouth-pursing": 0.10},
    "viseme_FF": {"mouth-depression": 0.32, "mouth-retraction": 0.38, "mouth-compression": 0.22},
    "viseme_TH": {"mouth-open": 0.26, "mouth-retraction": 0.22, "mouth-eversion": 0.18},
    "viseme_DD": {"mouth-open": 0.32, "mouth-retraction": 0.24, "mouth-upward-retraction": 0.12},
    "viseme_kk": {"mouth-open": 0.42, "mouth-depression": 0.16},
    "viseme_CH": {"mouth-open": 0.30, "mouth-protusion": 0.52, "mouth-pursing": 0.38},
    "viseme_SS": {"mouth-open": 0.16, "mouth-retraction": 0.54, "mouth-corner-puller": 0.22},
    "viseme_nn": {"mouth-open": 0.24, "mouth-retraction": 0.18},
    "viseme_RR": {"mouth-open": 0.28, "mouth-pursing": 0.45, "mouth-protusion": 0.32},
    "viseme_aa": {"mouth-open": 0.64, "mouth-depression": 0.10, "mouth-corner-puller": 0.15},
    "viseme_E": {"mouth-open": 0.42, "mouth-retraction": 0.46, "mouth-corner-puller": 0.26},
    "viseme_I": {"mouth-open": 0.24, "mouth-retraction": 0.66, "mouth-corner-puller": 0.40, "mouth-upward-retraction": 0.15},
    "viseme_O": {"mouth-open": 0.54, "mouth-pursing": 0.72, "mouth-protusion": 0.40},
    "viseme_U": {"mouth-open": 0.26, "mouth-pursing": 0.88, "mouth-protusion": 0.66},
    "eyesClosed": {"eye-left-closure": 1.0, "eye-right-closure": 1.0},
    "smile": {
        "mouth-corner-puller": 0.62,
        "mouth-upward-retraction": 0.34,
        "mouth-retraction": 0.16,
        "eye-left-slit": 0.22,
        "eye-right-slit": 0.22,
    },
    "browUp": {
        "eyebrows-left-up": 0.84,
        "eyebrows-right-up": 0.84,
        "eyebrows-left-inner-up": 0.35,
        "eyebrows-right-inner-up": 0.35,
    },
    "browSoft": {
        "eyebrows-left-inner-up": 0.58,
        "eyebrows-right-inner-up": 0.58,
        "eyebrows-left-extern-up": 0.14,
        "eyebrows-right-extern-up": 0.14,
    },
}


def set_active(obj):
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj


def make_pbr_material(name, srgb_color=None, image=None, roughness=0.55, metallic=0.0, specular=0.35, coat=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    if image is not None:
        tex = nt.nodes.new("ShaderNodeTexImage")
        tex.image = image
        nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    elif srgb_color is not None:
        lin = srgb_to_lin(srgb_color)
        bsdf.inputs["Base Color"].default_value = (*lin, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = specular
    if coat > 0.0 and "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
        bsdf.inputs["Coat Roughness"].default_value = 0.06
    return mat


def strip_cornea_shells_and_get_eye_centers(eyes_obj):
    me = eyes_obj.data
    bm = bmesh.new()
    bm.from_mesh(me)
    uv_lay = bm.loops.layers.uv.active
    del_faces = []
    for f in bm.faces:
        us = [l[uv_lay].uv.x for l in f.loops]
        vs = [l[uv_lay].uv.y for l in f.loops]
        if (sum(us) / len(us)) > 0.84 and (sum(vs) / len(vs)) < 0.18:
            del_faces.append(f)
    if del_faces:
        bmesh.ops.delete(bm, geom=del_faces, context="FACES")
    loose = [v for v in bm.verts if not v.link_faces]
    if loose:
        bmesh.ops.delete(bm, geom=loose, context="VERTS")
    bm.to_mesh(me)
    bm.free()

    uv_data = me.uv_layers.active.data
    v_uv = {}
    for poly in me.polygons:
        for li in poly.loop_indices:
            v_uv[me.loops[li].vertex_index] = uv_data[li].uv.copy()

    centers = []
    for side_fn in (lambda x: x > 0, lambda x: x < 0):
        side_vs = [v for v in me.vertices if side_fn(v.co.x)]
        cx = sum(v.co.x for v in side_vs) / len(side_vs)
        cz = sum(v.co.z for v in side_vs) / len(side_vs)
        front_vs = [v for v in side_vs if v.co.y < (sum(vv.co.y for vv in side_vs) / len(side_vs))]
        front_vs.sort(key=lambda v: (v.co.x - cx) ** 2 + (v.co.z - cz) ** 2)
        pole = front_vs[:8]
        cu = sum(v_uv[v.index].x for v in pole) / len(pole)
        cv = sum(v_uv[v.index].y for v in pole) / len(pole)
        centers.append((cu, cv))
    return centers


def make_pixar_eye_image(name, cfg_eye, uv_centers, out_dir):
    size = 512
    yy, xx = np.mgrid[0:size, 0:size]
    u = xx / float(size - 1)
    v = yy / float(size - 1)

    def to_lin_arr(srgb3):
        return np.array(srgb_to_lin(srgb3), dtype=np.float32)

    sclera = to_lin_arr(hex_to_srgb("#f7f3ec"))
    img = np.zeros((size, size, 4), dtype=np.float32)
    img[..., 0:3] = sclera
    img[..., 3] = 1.0

    r_iris = cfg_eye["iris_radius"]
    r_pupil = cfg_eye["pupil_radius"]
    c_dark = to_lin_arr(cfg_eye["iris_dark"])
    c_mid = to_lin_arr(cfg_eye["iris_mid"])
    c_glow = to_lin_arr(cfg_eye["iris_glow"])

    for cu, cv in uv_centers:
        du = u - cu
        dv = v - cv
        dist = np.sqrt(du * du + dv * dv)
        ang = np.arctan2(dv, du)

        sclera_ao = np.clip(1.0 - np.maximum(0.0, dist - r_iris * 1.12) * 0.55, 0.78, 1.0)
        upper_sh = np.clip(1.0 - np.maximum(0.0, dv / max(r_iris * 1.4, 1e-4)) * 0.22, 0.78, 1.0)
        for c in range(3):
            img[..., c] = np.where(dist < 0.28, img[..., c] * sclera_ao * upper_sh, img[..., c])

        iris_mask = np.clip((r_iris * 1.03 - dist) / (r_iris * 0.08), 0.0, 1.0)
        t_rad = np.clip((dist - r_pupil) / max(r_iris - r_pupil, 1e-4), 0.0, 1.0)
        fibers = 0.5 + 0.5 * (
            0.55 * np.sin(ang * 28.0 + t_rad * 3.0)
            + 0.30 * np.sin(ang * 52.0 - t_rad * 4.0)
            + 0.15 * np.cos(ang * 14.0)
        )
        lower_crescent = np.clip((-dv / max(r_iris, 1e-4)) * 0.90 + 0.20, 0.0, 1.0) ** 1.5
        upper_iris_dim = np.clip(1.0 - np.clip(dv / max(r_iris, 1e-4), 0.0, 1.0) * 0.48, 0.52, 1.0)
        limbal_t = np.clip((t_rad - 0.68) / 0.32, 0.0, 1.0) ** 1.35
        inner_ring = np.clip(1.0 - t_rad * 2.2, 0.0, 1.0) * 0.24

        iris_rgb = np.zeros((size, size, 3), dtype=np.float32)
        for c in range(3):
            base_c = c_mid[c] * (0.84 + 0.28 * fibers)
            lit_c = base_c * (1.0 - lower_crescent * 0.42) + c_glow[c] * (lower_crescent * 0.65 + inner_ring * 0.40)
            lit_c = lit_c * (1.0 - limbal_t) + c_dark[c] * limbal_t
            iris_rgb[..., c] = np.clip(lit_c * upper_iris_dim, 0.0, 1.0)

        for c in range(3):
            img[..., c] = img[..., c] * (1.0 - iris_mask) + iris_rgb[..., c] * iris_mask

        pupil_mask = np.clip((r_pupil * 1.04 - dist) / (r_pupil * 0.14), 0.0, 1.0)
        for c in range(3):
            img[..., c] = img[..., c] * (1.0 - pupil_mask) + 0.003 * pupil_mask

        c1_d = np.sqrt((du - r_iris * 0.30) ** 2 + (dv - r_iris * 0.30) ** 2)
        c1 = np.clip((r_iris * 0.16 - c1_d) / (r_iris * 0.05), 0.0, 1.0)
        c2_d = np.sqrt((du + r_iris * 0.34) ** 2 + (dv + r_iris * 0.26) ** 2)
        c2 = np.clip((r_iris * 0.08 - c2_d) / (r_iris * 0.03), 0.0, 1.0) * 0.58
        catch = np.clip(c1 + c2, 0.0, 1.0)
        for c in range(3):
            img[..., c] = img[..., c] * (1.0 - catch * 0.94) + 0.96 * (catch * 0.94)

    os.makedirs(out_dir, exist_ok=True)
    png_path = os.path.join(out_dir, f"{name}_eye.png")
    bimg = bpy.data.images.new(f"{name}_eye", width=size, height=size, alpha=False)
    bimg.colorspace_settings.name = "sRGB"
    bimg.pixels.foreach_set(img.ravel())
    bimg.filepath_raw = png_path
    bimg.file_format = "PNG"
    bimg.save()
    return bimg


def paint_and_bake_pixar_skin(body_obj, name, cfg_skin, lm, out_dir):
    me = body_obj.data
    col_attr = me.color_attributes.get("PixarSkinCol")
    if col_attr:
        me.color_attributes.remove(col_attr)
    col_attr = me.color_attributes.new(name="PixarSkinCol", type="FLOAT_COLOR", domain="POINT")

    base = np.array(srgb_to_lin(cfg_skin["base"]), dtype=np.float32)
    blush = np.array(srgb_to_lin(cfg_skin["blush"]), dtype=np.float32)
    lip = np.array(srgb_to_lin(cfg_skin["lip"]), dtype=np.float32)
    lid = np.array(srgb_to_lin(cfg_skin["lid_shade"]), dtype=np.float32)
    ear_c = np.array(srgb_to_lin(cfg_skin["ear_warm"]), dtype=np.float32)
    mouth_inner = np.array(srgb_to_lin(hex_to_srgb("#5a1f22")), dtype=np.float32)
    nail_c = np.array(srgb_to_lin(hex_to_srgb("#f2d5cf")), dtype=np.float32)
    blush_s = cfg_skin["blush_strength"]
    lip_s = cfg_skin["lip_strength"]

    lips_idx = body_obj.vertex_groups["lips"].index if "lips" in body_obj.vertex_groups else -1
    ears_idx = body_obj.vertex_groups["ears"].index if "ears" in body_obj.vertex_groups else -1
    nails_idx = body_obj.vertex_groups["fingernails"].index if "fingernails" in body_obj.vertex_groups else -1

    eye_l = lm["eye_l"]
    eye_r = lm["eye_r"]
    nose = lm["nose"]
    mouth = lm["mouth"]
    chin = lm["chin"]
    cheek_l = Vector((eye_l.x + 0.014, eye_l.y + 0.008, eye_l.z - 0.032))
    cheek_r = Vector((eye_r.x - 0.014, eye_r.y + 0.008, eye_r.z - 0.032))

    lip_w = np.zeros(len(me.vertices), dtype=np.float32)
    ear_w = np.zeros(len(me.vertices), dtype=np.float32)
    nail_w = np.zeros(len(me.vertices), dtype=np.float32)
    for v in me.vertices:
        for g in v.groups:
            if g.group == lips_idx:
                lip_w[v.index] = g.weight
            elif g.group == ears_idx:
                ear_w[v.index] = g.weight
            elif g.group == nails_idx:
                nail_w[v.index] = g.weight

    adj = [[] for _ in range(len(me.vertices))]
    for e in me.edges:
        adj[e.vertices[0]].append(e.vertices[1])
        adj[e.vertices[1]].append(e.vertices[0])
    lip_w_smooth = lip_w.copy()
    for _ in range(2):
        nxt = lip_w_smooth.copy()
        for i, nbs in enumerate(adj):
            if nbs:
                nxt[i] = 0.58 * lip_w_smooth[i] + 0.42 * (sum(lip_w_smooth[j] for j in nbs) / len(nbs))
        lip_w_smooth = nxt

    mouth_bag_center = Vector((0.0, mouth.y + 0.042, mouth.z + 0.002))

    colors = np.zeros((len(me.vertices), 4), dtype=np.float32)
    for v in me.vertices:
        p = v.co
        c = base.copy()

        for ck in (cheek_l, cheek_r):
            d = Vector(((p.x - ck.x) / 0.032, (p.y - ck.y) / 0.034, (p.z - ck.z) / 0.025)).length
            w = math.exp(-d * d * 1.35) * blush_s
            c = c * (1.0 - w) + blush * w

        dn = Vector(((p.x - nose.x) / 0.017, (p.y - nose.y) / 0.018, (p.z - nose.z) / 0.016)).length
        wn = math.exp(-dn * dn * 1.8) * (blush_s * 0.52)
        c = c * (1.0 - wn) + blush * wn

        for ec in (eye_l, eye_r):
            d_lid = Vector(((p.x - ec.x) / 0.020, (p.y - (ec.y - 0.012)) / 0.014, (p.z - (ec.z + 0.008)) / 0.008)).length
            wl = math.exp(-d_lid * d_lid * 2.2) * 0.28
            c = c * (1.0 - wl) + lid * wl

        if ear_w[v.index] > 0.05:
            we = ear_w[v.index] * 0.25
            c = c * (1.0 - we) + ear_c * we

        if p.z < chin.z - 0.004 and p.z > chin.z - 0.060 and p.y < -0.02:
            d_chin = abs(p.z - (chin.z - 0.026)) / 0.026
            w_sh = math.exp(-d_chin * d_chin * 1.8) * 0.14 * max(0.0, 1.0 - abs(p.x) / 0.075)
            c = c * (1.0 - w_sh) + (base * np.array([0.82, 0.72, 0.66], dtype=np.float32)) * w_sh

        to_bag = mouth_bag_center - p
        is_inner_bag = (
            abs(p.x) < 0.036
            and (mouth.z - 0.018) < p.z < (mouth.z + 0.020)
            and (mouth.y + 0.016) < p.y < (mouth.y + 0.085)
            and to_bag.length > 1e-4
            and v.normal.dot(to_bag.normalized()) > 0.10
        )

        lw = float(lip_w_smooth[v.index])
        if is_inner_bag:
            c = mouth_inner.copy()
        elif lw > 0.01:
            w_lip = min(1.0, lw * 1.10) * lip_s
            c = c * (1.0 - w_lip) + lip * w_lip

        if nail_w[v.index] > 0.2:
            wnail = nail_w[v.index] * 0.35
            c = c * (1.0 - wnail) + nail_c * wnail

        colors[v.index, 0:3] = np.clip(c, 0.0, 1.0)
        colors[v.index, 3] = 1.0

    col_attr.data.foreach_set("color", colors.ravel())

    size = 1024
    os.makedirs(out_dir, exist_ok=True)
    png_path = os.path.join(out_dir, f"{name}_skin.png")
    bake_img = bpy.data.images.new(f"{name}_skin", width=size, height=size, alpha=False)
    bake_img.colorspace_settings.name = "sRGB"

    bake_mat = bpy.data.materials.new(f"{name}_skin_bake")
    bake_mat.use_nodes = True
    nt = bake_mat.node_tree
    nt.nodes.clear()
    out_n = nt.nodes.new("ShaderNodeOutputMaterial")
    emit_n = nt.nodes.new("ShaderNodeEmission")
    attr_n = nt.nodes.new("ShaderNodeAttribute")
    attr_n.attribute_name = "PixarSkinCol"
    img_n = nt.nodes.new("ShaderNodeTexImage")
    img_n.image = bake_img
    nt.links.new(attr_n.outputs["Color"], emit_n.inputs["Color"])
    nt.links.new(emit_n.outputs["Emission"], out_n.inputs["Surface"])

    for n in nt.nodes:
        n.select = False
    img_n.select = True
    nt.nodes.active = img_n

    prev_mats = list(body_obj.data.materials)
    body_obj.data.materials.clear()
    body_obj.data.materials.append(bake_mat)

    scene = bpy.context.scene
    prev_engine = scene.render.engine
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 1
    scene.render.bake.margin = 10

    set_active(body_obj)
    bpy.ops.object.bake(type="EMIT")

    bake_img.filepath_raw = png_path
    bake_img.file_format = "PNG"
    bake_img.save()

    scene.render.engine = prev_engine
    body_obj.data.materials.clear()
    for m in prev_mats:
        body_obj.data.materials.append(m)
    bpy.data.materials.remove(bake_mat)
    return bake_img


def measure_landmarks(body_obj):
    me = body_obj.data
    body_vg = body_obj.vertex_groups["body"].index
    ears_vg = body_obj.vertex_groups["ears"].index
    body_vs = [v.co.copy() for v in me.vertices if any(g.group == body_vg and g.weight > 0.5 for g in v.groups)]

    zmax = max(p.z for p in body_vs)
    head_vs = [p for p in body_vs if p.z > zmax - 0.25]
    head_ymin = min(p.y for p in head_vs)
    head_ymax = max(p.y for p in head_vs)
    skull_vs = [
        v.co for v in me.vertices
        if any(g.group == body_vg and g.weight > 0.5 for g in v.groups)
        and not any(g.group == ears_vg and g.weight > 0.3 for g in v.groups)
        and v.co.z > zmax - 0.20
    ]
    skull_rx = max(abs(p.x) for p in skull_vs)

    def vg_center(vg_name):
        idx = body_obj.vertex_groups[vg_name].index
        pts = [v.co for v in me.vertices if any(g.group == idx and g.weight > 0.5 for g in v.groups)]
        return sum(pts, Vector((0, 0, 0))) / max(1, len(pts))

    eye_l = vg_center("helper-l-eye")
    eye_r = vg_center("helper-r-eye")
    lips_c = vg_center("lips")

    nose_cands = [p for p in head_vs if abs(p.x) < 0.014 and lips_c.z + 0.01 < p.z < eye_l.z]
    nose = min(nose_cands, key=lambda p: p.y)

    chin_cands = [p for p in head_vs if abs(p.x) < 0.016 and p.z < lips_c.z - 0.012 and p.y < -0.08]
    chin = min(chin_cands, key=lambda p: p.z)

    fh_cands = [p for p in head_vs if abs(p.x) < 0.018 and eye_l.z + 0.042 < p.z < zmax - 0.025]
    forehead = min(fh_cands, key=lambda p: p.y)

    neck_c = vg_center("joint-neck")
    sh_l = vg_center("joint-l-shoulder")
    sh_r = vg_center("joint-r-shoulder")
    pelvis_c = vg_center("joint-pelvis")
    el_l = vg_center("joint-l-elbow")
    el_r = vg_center("joint-r-elbow")
    wr_l = vg_center("joint-l-hand")
    wr_r = vg_center("joint-r-hand")

    head_center = Vector((0.0, (head_ymin + head_ymax) * 0.48 + 0.015, eye_l.z + 0.024))

    return {
        "zmax": zmax,
        "head_center": head_center,
        "head_ymin": head_ymin,
        "head_ymax": head_ymax,
        "skull_rx": skull_rx,
        "eye_l": eye_l,
        "eye_r": eye_r,
        "nose": nose,
        "mouth": lips_c,
        "chin": chin,
        "forehead": forehead,
        "neck": neck_c,
        "sh_l": sh_l,
        "sh_r": sh_r,
        "pelvis": pelvis_c,
        "elbow_l": el_l,
        "elbow_r": el_r,
        "wrist_l": wr_l,
        "wrist_r": wr_r,
    }


def make_flat_lock_mesh(name, spine_pts, widths, thicknesses, normal_ref, col):
    bm = bmesh.new()
    n_pts = len(spine_pts)
    rings = []
    for i, pt in enumerate(spine_pts):
        p = Vector(pt)
        if i == 0:
            tang = (Vector(spine_pts[1]) - p).normalized()
        elif i == n_pts - 1:
            tang = (p - Vector(spine_pts[i - 1])).normalized()
        else:
            tang = (Vector(spine_pts[i + 1]) - Vector(spine_pts[i - 1])).normalized()

        out = p - normal_ref
        if out.length < 1e-4:
            out = Vector((0, -1, 0))
        out = out.normalized()
        side = tang.cross(out)
        if side.length < 1e-4:
            side = Vector((1, 0, 0))
        side = side.normalized()
        out = side.cross(tang).normalized()

        w = widths[i] * 0.5
        t = thicknesses[i] * 0.5
        ring = [
            bm.verts.new(p - side * w),
            bm.verts.new(p - side * (w * 0.55) + out * (t * 0.85)),
            bm.verts.new(p + out * t),
            bm.verts.new(p + side * (w * 0.55) + out * (t * 0.85)),
            bm.verts.new(p + side * w),
            bm.verts.new(p + side * (w * 0.50) - out * (t * 0.50)),
            bm.verts.new(p - out * (t * 0.55)),
            bm.verts.new(p - side * (w * 0.50) - out * (t * 0.50)),
        ]
        rings.append(ring)

    m = len(rings[0])
    for i in range(n_pts - 1):
        for j in range(m):
            jn = (j + 1) % m
            bm.faces.new((rings[i][j], rings[i][jn], rings[i + 1][jn], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])

    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new(name, me)
    col.objects.link(obj)
    return obj


def smoothstep(edge0, edge1, x):
    t = max(0.0, min(1.0, (x - edge0) / max(1e-6, edge1 - edge0)))
    return t * t * (3.0 - 2.0 * t)


def build_continuous_sculpted_hair_shell(name, style, lm, col):
    zmax = lm["zmax"]
    eye_z = lm["eye_l"].z
    fh_y = lm["forehead"].y
    back_y = lm["head_ymax"]
    rx = lm["skull_rx"]
    jaw_z = lm["chin"].z
    sh_z = lm["sh_l"].z

    ry = (back_y - fh_y) * 0.515
    cy = (fh_y + back_y) * 0.50 + 0.005
    cz = eye_z + 0.018

    bm = bmesh.new()
    n_u = 56
    n_v = 20

    is_female = style in ("hana_bob", "clara_waves")
    part_theta = 0.28 if style == "hana_bob" else (-0.06 if style == "clara_waves" else (0.32 if style == "ken_comma" else -0.35))

    rings = []
    for iv in range(n_v):
        v = iv / float(n_v - 1)
        ring = []
        for iu in range(n_u):
            theta = (iu / float(n_u)) * 2.0 * math.pi - math.pi
            abs_t = abs(theta)

            d_part = abs(((theta - part_theta + math.pi) % (2.0 * math.pi)) - math.pi)
            part_dip = -0.0030 * math.exp(-((d_part / 0.14) ** 2)) * smoothstep(0.04, 0.20, v) * (1.0 - v * 0.75) * (1.0 if abs_t < 1.4 else 0.25)

            groove = (
                0.0018 * math.sin(theta * 16.0 + v * 2.0)
                + 0.0010 * math.cos(theta * 27.0 - v * 2.5)
            ) * smoothstep(0.08, 0.35, v)

            if style == "hana_bob":
                # Full silky rounded C-curl bob covering temples 100% cleanly!
                face_t = smoothstep(0.40, 0.88, abs_t)
                back_t = smoothstep(1.30, 2.50, abs_t)
                z_end_front = eye_z + 0.052
                z_end_side = jaw_z - 0.022
                z_end_back = jaw_z - 0.036
                z_end = z_end_front * (1.0 - face_t) + (z_end_side * (1.0 - back_t) + z_end_back * back_t) * face_t
                z_top = zmax + 0.019

                if v == 0:
                    px, py, pz = 0.003 * math.sin(theta), cy - 0.003 * math.cos(theta), z_top
                else:
                    ease_v = 1.0 - math.cos(v * math.pi * 0.5)
                    pz = z_top * (1.0 - ease_v) + z_end * ease_v
                    if pz >= cz:
                        sin_a = math.sqrt(max(0.0004, 1.0 - min(1.0, ((pz - cz) / max(0.04, z_top - cz)) ** 2)))
                    else:
                        sin_a = 1.0
                    below_t = smoothstep(cz + 0.015, z_end, pz) * face_t
                    # Charming Pixar rounded C-curl fullness at cheeks curving softly inward at jaw!
                    c_bell = math.sin(below_t * math.pi) * 0.018
                    c_tuck = -0.026 * (below_t ** 2.1)
                    front_flush = (1.0 - face_t) * (-0.005 * (v ** 1.6))
                    pad = 0.021 + c_bell + c_tuck + front_flush + part_dip + groove
                    px = (rx + pad) * sin_a * math.sin(theta)
                    py = cy - (ry + pad) * sin_a * math.cos(theta)

            elif style == "clara_waves":
                # Lush warm chestnut shoulder-skimming Pixar waves clearing mock-neck collar cleanly!
                face_t = smoothstep(0.42, 0.90, abs_t)
                back_t = smoothstep(1.30, 2.50, abs_t)
                z_end_front = eye_z + 0.056
                z_end_side = max(sh_z + 0.046, jaw_z - 0.044)
                z_end_back = max(sh_z + 0.004, jaw_z - 0.082)
                z_end = z_end_front * (1.0 - face_t) + (z_end_side * (1.0 - back_t) + z_end_back * back_t) * face_t
                z_top = zmax + 0.022

                if v == 0:
                    px, py, pz = 0.003 * math.sin(theta), cy - 0.003 * math.cos(theta), z_top
                else:
                    ease_v = 1.0 - math.cos(v * math.pi * 0.5)
                    pz = z_top * (1.0 - ease_v) + z_end * ease_v
                    if pz >= cz:
                        sin_a = math.sqrt(max(0.0004, 1.0 - min(1.0, ((pz - cz) / max(0.04, z_top - cz)) ** 2)))
                    else:
                        sin_a = 1.0
                    below_t = smoothstep(cz + 0.015, z_end, pz) * face_t
                    s_wave = 0.012 * math.sin(below_t * math.pi * 1.6) * face_t
                    flare = 0.018 * (below_t ** 1.1) - 0.006 * (below_t ** 2.8)
                    front_flush = (1.0 - face_t) * (-0.007 * (v ** 1.6))
                    pad = 0.020 + flare + s_wave + front_flush + part_dip + groove * 1.15
                    px = (rx + pad) * sin_a * math.sin(theta)
                    py = cy - (ry + pad) * sin_a * math.cos(theta) + 0.018 * (below_t ** 1.4) * face_t

            elif style == "ken_comma":
                side_t = smoothstep(0.56, 1.10, abs_t)
                back_t = smoothstep(1.65, 2.45, abs_t)
                z_end_front = eye_z + 0.056
                z_end_side = eye_z + 0.008
                z_end_back = jaw_z + 0.036
                z_end = z_end_front * (1.0 - side_t) + (z_end_side * (1.0 - back_t) + z_end_back * back_t) * side_t
                z_top = zmax + 0.020

                if v == 0:
                    px, py, pz = 0.003 * math.sin(theta), cy - 0.003 * math.cos(theta), z_top
                else:
                    ease_v = 1.0 - math.cos(v * math.pi * 0.5)
                    pz = z_top * (1.0 - ease_v) + z_end * ease_v
                    u_z = (pz - cz) / max(0.04, (z_top - cz) if pz >= cz else 0.115)
                    sin_a = math.sqrt(max(0.0004, 1.0 - min(0.92, u_z * u_z)))
                    pad = 0.016 * (1.0 - 0.72 * (v ** 1.5)) + part_dip + groove * 0.7
                    px = (rx + pad) * sin_a * math.sin(theta)
                    py = cy - (ry + pad) * sin_a * math.cos(theta)

            else:  # liam_quiff — cohesive fuller modern handsome swept haircut!
                side_t = smoothstep(0.58, 1.10, abs_t)
                back_t = smoothstep(1.65, 2.45, abs_t)
                z_end_front = eye_z + 0.056
                z_end_side = eye_z + 0.008
                z_end_back = jaw_z + 0.038
                z_end = z_end_front * (1.0 - side_t) + (z_end_side * (1.0 - back_t) + z_end_back * back_t) * side_t
                wave_lift = 0.016 * (max(0.0, math.cos(theta - 0.20)) ** 1.5) * (1.0 - v * 0.80)
                z_top = zmax + 0.020 + wave_lift

                if v == 0:
                    px, py, pz = 0.003 * math.sin(theta), cy - 0.003 * math.cos(theta), zmax + 0.024
                else:
                    ease_v = 1.0 - math.cos(v * math.pi * 0.5)
                    pz = z_top * (1.0 - ease_v) + z_end * ease_v
                    u_z = (pz - cz) / max(0.04, (z_top - cz) if pz >= cz else 0.115)
                    sin_a = math.sqrt(max(0.0004, 1.0 - min(0.92, u_z * u_z)))
                    top_vol = 0.018 * (1.0 - 0.70 * (v ** 1.4)) + 0.006 * max(0.0, math.cos(theta - 0.18)) * (1.0 - v)
                    pad = top_vol + part_dip + groove * 0.65
                    px = (rx + pad) * sin_a * math.sin(theta)
                    py = cy - (ry + pad) * sin_a * math.cos(theta)

            ring.append(bm.verts.new((px, py, pz)))
        rings.append(ring)

    for iv in range(n_v - 1):
        for iu in range(n_u):
            iun = (iu + 1) % n_u
            bm.faces.new((rings[iv][iu], rings[iv][iun], rings[iv + 1][iun], rings[iv + 1][iu]))

    bm.faces.new(rings[0])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])

    me = bpy.data.meshes.new(f"{name}_shell_me")
    bm.to_mesh(me)
    bm.free()
    shell = bpy.data.objects.new(f"{name}_shell", me)
    col.objects.link(shell)

    set_active(shell)
    sol = shell.modifiers.new("Solidify", "SOLIDIFY")
    sol.thickness = 0.0075 if is_female else 0.0055
    sol.offset = -1.0
    sub = shell.modifiers.new("Subsurf", "SUBSURF")
    sub.levels = 1
    sub.render_levels = 1
    bpy.ops.object.modifier_apply(modifier="Solidify")
    bpy.ops.object.modifier_apply(modifier="Subsurf")
    return shell


def build_sculpted_pixar_hair(body_obj, rig_obj, name, cfg, lm):
    col = bpy.context.collection
    style = cfg["hair_style"]
    hc = lm["head_center"]
    zmax = lm["zmax"]
    eye_z = lm["eye_l"].z
    fh_y = lm["forehead"].y

    shell = build_continuous_sculpted_hair_shell(name, style, lm, col)

    # Fitted smooth dark hair-color scalp under-cap (+4.5mm off cranium) so ZERO bald skin
    # sliver can EVER peek through temples, hair parts, or curved bangs from any angle!
    undercap = body_obj.copy()
    undercap.data = body_obj.data.copy()
    undercap.name = f"{name}_hair_undercap"
    col.objects.link(undercap)
    undercap.modifiers.clear()
    if undercap.data.shape_keys:
        undercap.shape_key_clear()
    set_active(undercap)
    u_bm = bmesh.new()
    u_bm.from_mesh(undercap.data)
    b_vg = undercap.vertex_groups["body"].index if "body" in undercap.vertex_groups else -1
    e_vg = undercap.vertex_groups["ears"].index if "ears" in undercap.vertex_groups else -1
    u_def = u_bm.verts.layers.deform.active
    keep_u = set()
    for v in u_bm.verts:
        d = v[u_def] if u_def else {}
        if b_vg >= 0 and d.get(b_vg, 0.0) < 0.5:
            continue
        if e_vg >= 0 and d.get(e_vg, 0.0) > 0.25:
            continue
        p = v.co
        t_back = smoothstep(fh_y + 0.005, lm["head_ymax"] - 0.02, p.y)
        z_cut = (eye_z + 0.044) * (1.0 - t_back) + (lm["chin"].z + 0.036) * t_back
        if p.z >= z_cut:
            keep_u.add(v)
    bmesh.ops.delete(u_bm, geom=[v for v in u_bm.verts if v not in keep_u], context="VERTS")
    keep_largest_island(u_bm)
    u_bm.normal_update()
    for v in u_bm.verts:
        v.co += v.normal * 0.0055
    bmesh.ops.smooth_vert(u_bm, verts=u_bm.verts[:], factor=0.5, use_axis_x=True, use_axis_y=True, use_axis_z=True)
    u_bm.to_mesh(undercap.data)
    u_bm.free()

    parts = [shell, undercap]

    if style == "hana_bob":
        bangs = [
            (
                [(0.028, fh_y + 0.032, zmax + 0.008), (0.004, fh_y - 0.002, eye_z + 0.068), (-0.026, fh_y - 0.006, eye_z + 0.044), (-0.058, fh_y + 0.008, eye_z + 0.028)],
                [0.022, 0.030, 0.024, 0.005],
                [0.007, 0.009, 0.007, 0.002],
            ),
            (
                [(0.020, fh_y + 0.038, zmax + 0.008), (-0.018, fh_y + 0.000, eye_z + 0.072), (-0.056, fh_y + 0.006, eye_z + 0.046), (-0.082, fh_y + 0.026, eye_z + 0.016)],
                [0.020, 0.028, 0.024, 0.006],
                [0.007, 0.009, 0.007, 0.002],
            ),
            (
                [(0.030, fh_y + 0.026, zmax + 0.004), (0.016, fh_y - 0.004, eye_z + 0.056), (-0.002, fh_y - 0.006, eye_z + 0.038), (-0.018, fh_y - 0.003, eye_z + 0.030)],
                [0.015, 0.019, 0.014, 0.003],
                [0.005, 0.007, 0.005, 0.002],
            ),
            (
                [(0.034, fh_y + 0.030, zmax + 0.006), (0.058, fh_y + 0.006, eye_z + 0.058), (0.078, fh_y + 0.022, eye_z + 0.026), (0.088, fh_y + 0.042, eye_z - 0.010)],
                [0.020, 0.026, 0.022, 0.006],
                [0.007, 0.009, 0.007, 0.002],
            ),
        ]
        for i, (pts, ws, ts) in enumerate(bangs):
            parts.append(make_flat_lock_mesh(f"{name}_bang_{i}", pts, ws, ts, hc, col))

    elif style == "clara_waves":
        curtains = [
            (
                [(-0.006, fh_y + 0.034, zmax + 0.012), (-0.038, fh_y - 0.004, eye_z + 0.070), (-0.068, fh_y + 0.008, eye_z + 0.038), (-0.088, fh_y + 0.034, eye_z - 0.014)],
                [0.024, 0.030, 0.026, 0.008],
                [0.008, 0.010, 0.009, 0.003],
            ),
            (
                [(0.006, fh_y + 0.034, zmax + 0.012), (0.038, fh_y - 0.004, eye_z + 0.070), (0.068, fh_y + 0.008, eye_z + 0.038), (0.088, fh_y + 0.034, eye_z - 0.014)],
                [0.024, 0.030, 0.026, 0.008],
                [0.008, 0.010, 0.009, 0.003],
            ),
            (
                [(-0.008, fh_y + 0.026, zmax + 0.005), (-0.026, fh_y - 0.005, eye_z + 0.056), (-0.050, fh_y + 0.002, eye_z + 0.036), (-0.068, fh_y + 0.020, eye_z + 0.018)],
                [0.016, 0.022, 0.016, 0.004],
                [0.006, 0.008, 0.006, 0.002],
            ),
            (
                [(0.008, fh_y + 0.026, zmax + 0.005), (0.026, fh_y - 0.005, eye_z + 0.056), (0.050, fh_y + 0.002, eye_z + 0.036), (0.068, fh_y + 0.020, eye_z + 0.018)],
                [0.016, 0.022, 0.016, 0.004],
                [0.006, 0.008, 0.006, 0.002],
            ),
        ]
        for i, (pts, ws, ts) in enumerate(curtains):
            parts.append(make_flat_lock_mesh(f"{name}_curt_{i}", pts, ws, ts, hc, col))

    elif style == "ken_comma":
        commas = [
            (
                [(0.028, fh_y + 0.030, zmax + 0.010), (0.004, fh_y - 0.001, eye_z + 0.070), (-0.024, fh_y - 0.005, eye_z + 0.046), (-0.050, fh_y + 0.006, eye_z + 0.032)],
                [0.022, 0.028, 0.020, 0.004],
                [0.007, 0.009, 0.007, 0.002],
            ),
            (
                [(0.022, fh_y + 0.036, zmax + 0.010), (-0.018, fh_y + 0.002, eye_z + 0.072), (-0.050, fh_y + 0.008, eye_z + 0.048), (-0.072, fh_y + 0.026, eye_z + 0.030)],
                [0.020, 0.026, 0.018, 0.004],
                [0.007, 0.009, 0.007, 0.002],
            ),
            (
                [(0.028, fh_y + 0.022, zmax + 0.004), (0.014, fh_y - 0.003, eye_z + 0.058), (-0.004, fh_y - 0.005, eye_z + 0.040), (-0.016, fh_y - 0.002, eye_z + 0.032)],
                [0.014, 0.018, 0.013, 0.003],
                [0.005, 0.007, 0.005, 0.002],
            ),
            (
                [(0.034, fh_y + 0.028, zmax + 0.008), (0.054, fh_y + 0.004, eye_z + 0.064), (0.068, fh_y + 0.016, eye_z + 0.042), (0.076, fh_y + 0.032, eye_z + 0.026)],
                [0.018, 0.022, 0.016, 0.004],
                [0.006, 0.008, 0.006, 0.002],
            ),
        ]
        for i, (pts, ws, ts) in enumerate(commas):
            parts.append(make_flat_lock_mesh(f"{name}_comma_{i}", pts, ws, ts, hc, col))

    else:  # liam_quiff — cohesive swept-back & gently side-parted modern Pixar cut (zero floating lock!)
        waves = [
            (
                [(-0.048, fh_y + 0.012, eye_z + 0.054), (-0.022, fh_y - 0.004, eye_z + 0.074), (0.014, fh_y + 0.008, zmax + 0.014), (0.054, fh_y + 0.048, zmax + 0.006)],
                [0.018, 0.032, 0.030, 0.014],
                [0.006, 0.011, 0.010, 0.006],
            ),
            (
                [(-0.016, fh_y + 0.002, eye_z + 0.056), (0.014, fh_y - 0.005, eye_z + 0.078), (0.046, fh_y + 0.014, zmax + 0.012), (0.072, fh_y + 0.048, zmax + 0.002)],
                [0.016, 0.028, 0.026, 0.012],
                [0.006, 0.010, 0.009, 0.005],
            ),
            (
                [(-0.064, fh_y + 0.024, eye_z + 0.046), (-0.048, fh_y + 0.008, eye_z + 0.068), (-0.016, fh_y + 0.022, zmax + 0.014), (0.022, fh_y + 0.060, zmax + 0.008)],
                [0.016, 0.026, 0.024, 0.010],
                [0.006, 0.009, 0.009, 0.005],
            ),
            # Right-temple flush sweep blending smoothly UP into crown!
            (
                [(0.012, fh_y + 0.002, eye_z + 0.062), (0.040, fh_y + 0.004, eye_z + 0.074), (0.064, fh_y + 0.024, zmax - 0.002), (0.076, fh_y + 0.052, zmax - 0.016)],
                [0.014, 0.024, 0.022, 0.010],
                [0.006, 0.010, 0.009, 0.005],
            ),
        ]
        for i, (pts, ws, ts) in enumerate(waves):
            parts.append(make_flat_lock_mesh(f"{name}_quiff_{i}", pts, ws, ts, hc, col))

    for lo in parts[2:]:
        set_active(lo)
        sub = lo.modifiers.new("Subsurf", "SUBSURF")
        sub.levels = 1
        sub.render_levels = 1
        bpy.ops.object.modifier_apply(modifier="Subsurf")

    bpy.ops.object.select_all(action="DESELECT")
    for p in parts:
        p.select_set(True)
    bpy.context.view_layer.objects.active = shell
    bpy.ops.object.join()

    hair_obj = shell
    hair_obj.name = f"{name}_hair"
    set_active(hair_obj)
    bpy.ops.object.shade_smooth()

    hair_mat = make_pbr_material(f"{name}_hair_mat", srgb_color=cfg["hair_color"], roughness=0.54, specular=0.34)
    hair_obj.data.materials.clear()
    hair_obj.data.materials.append(hair_mat)

    hair_obj.vertex_groups.clear()
    vg_head = hair_obj.vertex_groups.new(name="head")
    vg_head.add([v.index for v in hair_obj.data.vertices], 1.0, "REPLACE")
    arm_mod = hair_obj.modifiers.new("Armature", "ARMATURE")
    arm_mod.object = rig_obj
    hair_obj.parent = rig_obj
    return hair_obj


def build_sculpted_brows_and_lashes(body_obj, rig_obj, name, cfg, lm):
    col = bpy.context.collection
    me = body_obj.data
    body_vg = body_obj.vertex_groups["body"].index
    head_pts = [v.co.copy() for v in me.vertices if any(g.group == body_vg and g.weight > 0.5 for g in v.groups) and v.co.z > lm["eye_l"].z - 0.04]
    hc = lm["head_center"]

    def snap_front_y(x_val, z_val, offset=-0.0018):
        cands = [p for p in head_pts if abs(p.x - x_val) < 0.010 and abs(p.z - z_val) < 0.010 and p.y < -0.05]
        if not cands:
            cands = sorted(head_pts, key=lambda p: (p.x - x_val) ** 2 + (p.z - z_val) ** 2)[:6]
        best = min(cands, key=lambda p: p.y)
        return (x_val, best.y + offset, z_val)

    brow_objs = []
    bh = cfg["brow_height"]
    arch = cfg["brow_arch"]
    el = lm["eye_l"]

    for sgn, side in [(1.0, "L"), (-1.0, "R")]:
        x_in = sgn * (abs(el.x) - 0.019)
        x_m1 = sgn * (abs(el.x) - 0.005)
        x_pk = sgn * (abs(el.x) + 0.010)
        x_m2 = sgn * (abs(el.x) + 0.019)
        x_out = sgn * (abs(el.x) + 0.025)
        z_base = el.z + (0.0225 if cfg["gender"] == "female" else 0.0210)
        pts = [
            snap_front_y(x_in, z_base + 0.0005, -0.0016),
            snap_front_y(x_m1, z_base + arch * 0.72, -0.0020),
            snap_front_y(x_pk, z_base + arch, -0.0020),
            snap_front_y(x_m2, z_base + arch * 0.55, -0.0018),
            snap_front_y(x_out, z_base - 0.0005, -0.0014),
        ]
        widths = [bh * 0.72, bh * 1.05, bh * 0.92, bh * 0.62, bh * 0.24]
        thicks = [0.0024, 0.0028, 0.0028, 0.0022, 0.0012]
        lo = make_flat_lock_mesh(f"{name}_brow_{side}", pts, widths, thicks, hc, col)
        set_active(lo)
        sub = lo.modifiers.new("Subsurf", "SUBSURF")
        sub.levels = 1
        bpy.ops.object.modifier_apply(modifier="Subsurf")
        brow_objs.append(lo)

    bpy.ops.object.select_all(action="DESELECT")
    for o in brow_objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = brow_objs[0]
    bpy.ops.object.join()
    brows_obj = brow_objs[0]
    brows_obj.name = f"{name}_brows"
    bpy.ops.object.shade_smooth()
    brow_mat = make_pbr_material(f"{name}_brow_mat", srgb_color=cfg["brow_color"], roughness=0.64, specular=0.25)
    brows_obj.data.materials.clear()
    brows_obj.data.materials.append(brow_mat)

    lash_objs = []
    lh = cfg["lash_height"]
    for vg_name, sgn, side in [("helper-l-eyelashes-2", 1.0, "L"), ("helper-r-eyelashes-2", -1.0, "R")]:
        idx = body_obj.vertex_groups[vg_name].index
        pts_raw = [v.co.copy() for v in me.vertices if any(g.group == idx and g.weight > 0.5 for g in v.groups)]
        pts_raw.sort(key=lambda p: sgn * p.x)
        bins = 6
        arc = []
        for b in range(bins):
            i0 = int(b * len(pts_raw) / bins)
            i1 = max(i0 + 1, int((b + 1) * len(pts_raw) / bins))
            chunk = pts_raw[i0:i1]
            chunk.sort(key=lambda p: p.y)
            sub = chunk[: max(1, len(chunk) // 2)]
            avg = sum(sub, Vector((0, 0, 0))) / len(sub)
            wing = (0.0014 if cfg["gender"] == "female" else 0.0) * (b / float(bins - 1)) ** 2
            arc.append((avg.x + sgn * 0.0010 * (b / float(bins - 1)), avg.y - 0.0016, avg.z + wing))
        widths = [lh * 0.40, lh * 0.85, lh * 1.08, lh * 1.18, lh * 1.24, lh * (0.82 if cfg["gender"] == "female" else 0.42)]
        thicks = [0.0013, 0.0018, 0.0020, 0.0022, 0.0022, 0.0014]
        lo = make_flat_lock_mesh(f"{name}_lash_{side}", arc, widths, thicks, hc, col)
        set_active(lo)
        sub = lo.modifiers.new("Subsurf", "SUBSURF")
        sub.levels = 1
        bpy.ops.object.modifier_apply(modifier="Subsurf")
        lash_objs.append(lo)

    bpy.ops.object.select_all(action="DESELECT")
    for o in lash_objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = lash_objs[0]
    bpy.ops.object.join()
    lashes_obj = lash_objs[0]
    lashes_obj.name = f"{name}_lashes"
    bpy.ops.object.shade_smooth()
    lash_col = tuple(c * 0.45 for c in cfg["brow_color"])
    lash_mat = make_pbr_material(f"{name}_lash_mat", srgb_color=lash_col, roughness=0.48, specular=0.22)
    lashes_obj.data.materials.clear()
    lashes_obj.data.materials.append(lash_mat)

    for obj in (brows_obj, lashes_obj):
        obj.vertex_groups.clear()
        vg = obj.vertex_groups.new(name="head")
        vg.add([v.index for v in obj.data.vertices], 1.0, "REPLACE")
        arm_mod = obj.modifiers.new("Armature", "ARMATURE")
        arm_mod.object = rig_obj
        obj.parent = rig_obj

    return brows_obj, lashes_obj


def keep_largest_island(bm):
    bm.verts.ensure_lookup_table()
    vis = set()
    comps = []
    for v in bm.verts:
        if v.index in vis:
            continue
        q = [v]
        vis.add(v.index)
        comp = []
        while q:
            cur = q.pop()
            comp.append(cur)
            for e in cur.link_edges:
                ov = e.other_vert(cur)
                if ov.index not in vis:
                    vis.add(ov.index)
                    q.append(ov)
        comps.append(comp)
    if len(comps) <= 1:
        return
    comps.sort(key=len, reverse=True)
    drop = [v for comp in comps[1:] for v in comp]
    bmesh.ops.delete(bm, geom=drop, context="VERTS")


def build_ribbed_ring(name, center, r_in, r_out, height, rot_mat, mat, bone_name, rig_obj, col):
    bm = bmesh.new()
    n_seg = 36
    prof = [
        (r_in, -height * 0.48),
        (r_out, -height * 0.42),
        (r_out + 0.0025, 0.0),
        (r_out, height * 0.42),
        (r_in, height * 0.48),
        (r_in - 0.002, 0.0),
    ]
    rings = []
    for pr, pz in prof:
        ring = []
        for i in range(n_seg):
            ang = (i / float(n_seg)) * 2.0 * math.pi
            local = Vector((pr * math.sin(ang), -pr * math.cos(ang) * 0.96, pz))
            ring.append(bm.verts.new(center + (rot_mat @ local)))
        rings.append(ring)
    np_ = len(rings)
    for r in range(np_):
        rn = (r + 1) % np_
        for i in range(n_seg):
            in_ = (i + 1) % n_seg
            bm.faces.new((rings[r][i], rings[r][in_], rings[rn][in_], rings[rn][i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    me = bpy.data.meshes.new(name + "_me")
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new(name, me)
    col.objects.link(obj)
    set_active(obj)
    bpy.ops.object.shade_smooth()
    obj.data.materials.append(mat)
    vg = obj.vertex_groups.new(name=bone_name)
    vg.add([v.index for v in obj.data.vertices], 1.0, "REPLACE")
    arm = obj.modifiers.new("Armature", "ARMATURE")
    arm.object = rig_obj
    obj.parent = rig_obj
    return obj


def build_classroom_wardrobe(body_obj, rig_obj, name, cfg, lm):
    """
    Tailor seamless, high-craft Pixar knitwear sweaters & crisp collars:
    - ZERO sawtooth boundaries, ZERO nipple dimples, ZERO shoulder skin gaps!
    - Plush ribbed crew/mock collars + crisp pointed collars + matching ribbed wrist cuffs!
    """
    col = bpy.context.collection
    outfit = cfg["outfit"]
    style = outfit["style"]
    neck_z = lm["neck"].z
    pelvis_z = lm["pelvis"].z
    waist_cut_z = pelvis_z - 0.04

    hand_vgs = {
        g.index for g in body_obj.vertex_groups
        if any(k in g.name for k in ("wrist", "metacarpal", "finger"))
    }
    nipple_vgs = {
        g.index for g in body_obj.vertex_groups
        if "nipple" in g.name.lower()
    }
    wrist_x = abs(lm["wrist_l"].x) - 0.012

    def is_garment_vert(v, deform):
        co = v.co
        if co.z < waist_cut_z:
            return False
        d = v[deform] if deform else {}
        if sum(d.get(gi, 0.0) for gi in hand_vgs) > 0.12:
            return False
        if abs(co.x) > wrist_x + 0.006:
            return False

        # Tight snug neckline right up around base of neck so ZERO collarbone skin gaps ever appear!
        r_neck = math.sqrt(co.x * co.x + (co.y + 0.012) ** 2)
        z_top = neck_z + (0.014 if style == "mockneck_sweater" else -0.003)
        if r_neck < 0.078 and co.z > z_top:
            return False
        if co.z > neck_z + 0.018:
            return False
        return True

    shirt = body_obj.copy()
    shirt.data = body_obj.data.copy()
    shirt.name = f"{name}_top"
    col.objects.link(shirt)
    shirt.modifiers.clear()
    if shirt.data.shape_keys:
        shirt.shape_key_clear()

    mat_main = make_pbr_material(f"{name}_top_main", srgb_color=outfit["primary"], roughness=outfit["roughness"], specular=0.16)
    mat_sec = make_pbr_material(f"{name}_top_sec", srgb_color=outfit["secondary"], roughness=outfit["roughness"] - 0.06, specular=0.18)
    mat_cuff = make_pbr_material(f"{name}_top_cuff", srgb_color=outfit["cuff"], roughness=outfit["roughness"], specular=0.16)
    shirt.data.materials.clear()
    shirt.data.materials.append(mat_main)

    set_active(shirt)
    bm = bmesh.new()
    bm.from_mesh(shirt.data)
    body_vg = shirt.vertex_groups["body"].index if "body" in shirt.vertex_groups else -1
    deform = bm.verts.layers.deform.active

    garment_keep = set()
    for v in bm.verts:
        d = v[deform] if deform else {}
        if body_vg >= 0 and d.get(body_vg, 0.0) < 0.5:
            continue
        if is_garment_vert(v, deform):
            garment_keep.add(v)

    del_vs = [v for v in bm.verts if v not in garment_keep]
    bmesh.ops.delete(bm, geom=del_vs, context="VERTS")
    keep_largest_island(bm)
    for _ in range(3):
        spurs = [v for v in bm.verts if len(v.link_faces) <= 1]
        if not spurs:
            break
        bmesh.ops.delete(bm, geom=spurs, context="VERTS")

    # Smooth chest knitwear drape (flatten anatomy peaks slightly & smooth chest cleanly -> ZERO bumps/dots!)
    bm.normal_update()
    for v in bm.verts:
        d = v[deform] if deform else {}
        if any(d.get(ni, 0.0) > 0.02 for ni in nipple_vgs):
            v.co.y += 0.0045
    inflate = 0.0110 if style == "mockneck_sweater" else 0.0100
    for v in bm.verts:
        extra = 0.0075 if abs(v.co.x) < 0.145 and v.co.z < lm["sh_l"].z - 0.015 else 0.0
        v.co += v.normal * (inflate + extra)

    interior = [v for v in bm.verts if not v.is_boundary]
    boundary = [v for v in bm.verts if v.is_boundary]
    chest_int = [v for v in interior if abs(v.co.x) < 0.15 and v.co.z < lm["sh_l"].z - 0.015]
    for _ in range(24):
        bmesh.ops.smooth_vert(bm, verts=chest_int, factor=0.60, use_axis_x=True, use_axis_y=True, use_axis_z=True)
    for _ in range(4):
        bmesh.ops.smooth_vert(bm, verts=interior, factor=0.40, use_axis_x=True, use_axis_y=True, use_axis_z=True)
    for _ in range(4):
        bmesh.ops.smooth_vert(bm, verts=boundary, factor=0.35, use_axis_x=True, use_axis_y=True, use_axis_z=True)

    bm.to_mesh(shirt.data)
    bm.free()

    set_active(shirt)
    sol = shirt.modifiers.new("Solidify", "SOLIDIFY")
    sol.thickness = 0.0040
    sol.offset = 1.0
    bpy.ops.object.modifier_apply(modifier="Solidify")
    bpy.ops.object.shade_smooth()

    arm_mod = shirt.modifiers.new("Armature", "ARMATURE")
    arm_mod.object = rig_obj
    shirt.parent = rig_obj

    extras = []
    cy_neck = lm["neck"].y - 0.005
    r_n = 0.056 if cfg["gender"] == "female" else 0.068

    # 1) Plush tailored collar / layered neckline!
    if style == "mockneck_sweater":
        extras.append(
            build_ribbed_ring(
                f"{name}_mockneck",
                Vector((0.0, cy_neck, neck_z + 0.014)),
                r_in=r_n - 0.002,
                r_out=r_n + 0.016,
                height=0.048,
                rot_mat=Euler((math.radians(8), 0, 0), "XYZ").to_matrix(),
                mat=mat_sec,
                bone_name="spine01",
                rig_obj=rig_obj,
                col=col,
            )
        )
    elif style == "crew_over_tee":
        # Sleek tailored knit crew neckband + slim crisp inner tee rim peeking neatly above!
        extras.append(
            build_ribbed_ring(
                f"{name}_crewband",
                Vector((0.0, cy_neck - 0.004, neck_z - 0.008)),
                r_in=r_n + 0.001,
                r_out=r_n + 0.015,
                height=0.022,
                rot_mat=Euler((math.radians(15), 0, 0), "XYZ").to_matrix(),
                mat=mat_cuff,
                bone_name="spine01",
                rig_obj=rig_obj,
                col=col,
            )
        )
        extras.append(
            build_ribbed_ring(
                f"{name}_teerim",
                Vector((0.0, cy_neck - 0.002, neck_z + 0.005)),
                r_in=r_n - 0.002,
                r_out=r_n + 0.007,
                height=0.015,
                rot_mat=Euler((math.radians(12), 0, 0), "XYZ").to_matrix(),
                mat=mat_sec,
                bone_name="spine01",
                rig_obj=rig_obj,
                col=col,
            )
        )
    elif style == "sweater_with_collar":
        # Cozy sweater ribbed crew band + crisp peeking shirt collar (zero gaps!)
        extras.append(
            build_ribbed_ring(
                f"{name}_crewband",
                Vector((0.0, cy_neck - 0.004, neck_z - 0.008)),
                r_in=r_n + 0.002,
                r_out=r_n + 0.022,
                height=0.028,
                rot_mat=Euler((math.radians(16), 0, 0), "XYZ").to_matrix(),
                mat=mat_cuff,
                bone_name="spine01",
                rig_obj=rig_obj,
                col=col,
            )
        )
        # Sleek folded shirt collar resting cleanly right over the crew band!
        c_bm = bmesh.new()
        n_seg = 38
        z_base = neck_z - 0.008
        rings = []
        profiles = [
            (r_n - 0.002, z_base - 0.008),
            (r_n + 0.003, z_base + 0.024),
            (r_n + 0.019, z_base + 0.016),
            (r_n + 0.030, z_base - 0.010),
        ]
        for r_idx, (rad, z_lev) in enumerate(profiles):
            ring = []
            for i in range(n_seg):
                t_ang = i / float(n_seg - 1)
                ang = 0.28 + t_ang * (2.0 * math.pi - 0.56)
                front_close = max(0.0, math.cos(ang)) ** 1.5
                point_drop = front_close * (0.024 if r_idx >= 2 else 0.012)
                point_flare = front_close * (0.009 if r_idx == 3 else 0.0)
                px = (rad + point_flare) * math.sin(ang)
                py = cy_neck - (rad + point_flare) * math.cos(ang) * 0.94
                pz = z_lev - point_drop
                ring.append(c_bm.verts.new((px, py, pz)))
            rings.append(ring)
        for r in range(len(rings) - 1):
            for i in range(n_seg - 1):
                c_bm.faces.new((rings[r][i], rings[r][i + 1], rings[r + 1][i + 1], rings[r + 1][i]))
        bmesh.ops.recalc_face_normals(c_bm, faces=c_bm.faces[:])
        c_me = bpy.data.meshes.new(f"{name}_collar_me")
        c_bm.to_mesh(c_me)
        c_bm.free()
        collar_obj = bpy.data.objects.new(f"{name}_collar", c_me)
        col.objects.link(collar_obj)
        set_active(collar_obj)
        sol_c = collar_obj.modifiers.new("Solidify", "SOLIDIFY")
        sol_c.thickness = 0.0030
        sub_c = collar_obj.modifiers.new("Subsurf", "SUBSURF")
        sub_c.levels = 1
        bpy.ops.object.modifier_apply(modifier="Solidify")
        bpy.ops.object.modifier_apply(modifier="Subsurf")
        bpy.ops.object.shade_smooth()
        collar_obj.data.materials.append(mat_sec)
        vg_sp = collar_obj.vertex_groups.new(name="spine01")
        vg_sp.add([v.index for v in collar_obj.data.vertices], 1.0, "REPLACE")
        arm_c = collar_obj.modifiers.new("Armature", "ARMATURE")
        arm_c.object = rig_obj
        collar_obj.parent = rig_obj
        extras.append(collar_obj)

    # 2) Sleek fitted ribbed knit wrist cuffs overlapping cleanly over sleeve end (ZERO donut bulge, ZERO gap!)
    for side, el_pt, wr_pt in [("L", lm["elbow_l"], lm["wrist_l"]), ("R", lm["elbow_r"], lm["wrist_r"])]:
        axis = (wr_pt - el_pt).normalized()
        cuff_center = wr_pt - axis * 0.036
        rot_q = Vector((0, 0, 1)).rotation_difference(axis)
        r_wr = 0.029 if cfg["gender"] == "female" else 0.035
        extras.append(
            build_ribbed_ring(
                f"{name}_cuff_{side}",
                cuff_center,
                r_in=r_wr - 0.003,
                r_out=r_wr + 0.006,
                height=0.052,
                rot_mat=rot_q.to_matrix(),
                mat=mat_cuff,
                bone_name=f"lowerarm02.{side}",
                rig_obj=rig_obj,
                col=col,
            )
        )

    return shirt, extras, waist_cut_z, wrist_x


def build_facial_shapekeys(body_obj, brows_obj, lashes_obj, cfg):
    expr_dir = os.path.join(MPFB_DATA, "targets", "expression", "units", cfg["race_expr"])
    needed_units = sorted({u for rec in EXPRESSION_RECIPES.values() for u in rec.keys()})
    for u in needed_units:
        p = os.path.join(expr_dir, f"{u}.target.gz")
        if not os.path.exists(p):
            p = os.path.join(MPFB_DATA, "targets", "expression", "units", "caucasian", f"{u}.target.gz")
        TargetService.load_target(body_obj, p, weight=0.0, name=f"__facs_{u}")

    kb = body_obj.data.shape_keys.key_blocks
    for k in kb:
        k.value = 0.0

    created_keys = []
    for sk_name, recipe in EXPRESSION_RECIPES.items():
        for k in kb:
            k.value = 0.0
        for u, w in recipe.items():
            fk = kb.get(f"__facs_{u}")
            if fk:
                fk.value = w
        new_sk = body_obj.shape_key_add(name=sk_name, from_mix=True)
        new_sk.value = 0.0
        created_keys.append(sk_name)

    for u in needed_units:
        fk = body_obj.data.shape_keys.key_blocks.get(f"__facs_{u}")
        if fk:
            body_obj.shape_key_remove(fk)

    for acc_obj in (brows_obj, lashes_obj):
        arm_target = None
        for m in list(acc_obj.modifiers):
            if m.type == "ARMATURE":
                arm_target = m.object
                acc_obj.modifiers.remove(m)
        if not acc_obj.data.shape_keys:
            acc_obj.shape_key_add(name="Basis", from_mix=False)

        sd = acc_obj.modifiers.new("SurfDef", "SURFACE_DEFORM")
        sd.target = body_obj
        sd.falloff = 6.0
        set_active(acc_obj)
        for k in body_obj.data.shape_keys.key_blocks:
            k.value = 0.0
        bpy.ops.object.surfacedeform_bind(modifier="SurfDef")

        if sd.is_bound:
            for sk_name in ("eyesClosed", "smile", "browUp", "browSoft"):
                for k in body_obj.data.shape_keys.key_blocks:
                    k.value = 1.0 if k.name == sk_name else 0.0
                bpy.context.view_layer.update()
                dg = bpy.context.evaluated_depsgraph_get()
                eval_obj = acc_obj.evaluated_get(dg)
                eval_me = eval_obj.to_mesh()
                sk = acc_obj.shape_key_add(name=sk_name, from_mix=False)
                for i, v in enumerate(eval_me.vertices):
                    sk.data[i].co = v.co.copy()
                eval_obj.to_mesh_clear()
                sk.value = 0.0

        acc_obj.modifiers.remove(sd)
        for k in body_obj.data.shape_keys.key_blocks:
            k.value = 0.0
        if arm_target:
            am = acc_obj.modifiers.new("Armature", "ARMATURE")
            am.object = arm_target

    return created_keys


def trim_body_to_half_visible_skin(body_obj, waist_cut_z, wrist_x, lm):
    set_active(body_obj)
    for m in list(body_obj.modifiers):
        if m.type == "MASK":
            body_obj.modifiers.remove(m)

    body_vg = body_obj.vertex_groups["body"].index
    neck_z = lm["neck"].z

    bpy.ops.object.mode_set(mode="EDIT")
    bm = bmesh.from_edit_mesh(body_obj.data)
    deform = bm.verts.layers.deform.active

    del_vs = []
    for v in bm.verts:
        d = v[deform] if deform else {}
        if d.get(body_vg, 0.0) < 0.5:
            del_vs.append(v)
            continue
        p = v.co
        if p.z < waist_cut_z:
            del_vs.append(v)
            continue
        r_neck = math.sqrt(p.x * p.x + (p.y + 0.012) ** 2)
        # Delete ALL covered shoulder, upper-arm, forearm & torso skin safely outside neck & inside wrists!
        # (Guarantees ZERO shoulder poke-through when arms lower or wave!)
        if p.z < neck_z - 0.015 and r_neck > 0.066 and abs(p.x) < wrist_x - 0.018:
            del_vs.append(v)
            continue
        if p.z < neck_z - 0.062 and abs(p.x) < wrist_x - 0.018:
            del_vs.append(v)

    bmesh.ops.delete(bm, geom=del_vs, context="VERTS")
    loose = [v for v in bm.verts if not v.link_faces]
    if loose:
        bmesh.ops.delete(bm, geom=loose, context="VERTS")
    bmesh.update_edit_mesh(body_obj.data)
    bpy.ops.object.mode_set(mode="OBJECT")


def clean_upper_body_rig(rig_obj, skinned_objs, body_obj, teeth_obj, tongue_obj, eyes_obj):
    KEEP_BONES = {
        "root", "spine05", "spine04", "spine03", "spine02", "spine01",
        "neck01", "neck02", "neck03", "head", "jaw", "eye.L", "eye.R",
        "clavicle.L", "shoulder01.L", "upperarm01.L", "upperarm02.L", "lowerarm01.L", "lowerarm02.L", "wrist.L",
        "metacarpal1.L", "metacarpal2.L", "metacarpal3.L", "metacarpal4.L",
        "finger1-1.L", "finger1-2.L", "finger1-3.L",
        "finger2-1.L", "finger2-2.L", "finger2-3.L",
        "finger3-1.L", "finger3-2.L", "finger3-3.L",
        "finger4-1.L", "finger4-2.L", "finger4-3.L",
        "finger5-1.L", "finger5-2.L", "finger5-3.L",
        "clavicle.R", "shoulder01.R", "upperarm01.R", "upperarm02.R", "lowerarm01.R", "lowerarm02.R", "wrist.R",
        "metacarpal1.R", "metacarpal2.R", "metacarpal3.R", "metacarpal4.R",
        "finger1-1.R", "finger1-2.R", "finger1-3.R",
        "finger2-1.R", "finger2-2.R", "finger2-3.R",
        "finger3-1.R", "finger3-2.R", "finger3-3.R",
        "finger4-1.R", "finger4-2.R", "finger4-3.R",
        "finger5-1.R", "finger5-2.R", "finger5-3.R",
    }

    parent_map = {b.name: (b.parent.name if b.parent else None) for b in rig_obj.data.bones}

    def nearest_kept_ancestor(bname, allow_jaw=True):
        if bname == "jaw" and not allow_jaw:
            return "head"
        cur = bname
        while cur and cur not in KEEP_BONES:
            cur = parent_map.get(cur)
        if cur == "jaw" and not allow_jaw:
            return "head"
        return cur or "root"

    for obj in skinned_objs:
        if obj is eyes_obj:
            obj.vertex_groups.clear()
            vgl = obj.vertex_groups.new(name="eye.L")
            vgr = obj.vertex_groups.new(name="eye.R")
            for v in obj.data.vertices:
                if v.co.x >= 0.0:
                    vgl.add([v.index], 1.0, "REPLACE")
                else:
                    vgr.add([v.index], 1.0, "REPLACE")
            continue

        allow_jaw = obj in (teeth_obj, tongue_obj)
        bone_names = set(parent_map.keys())
        idx_to_name = {g.index: g.name for g in obj.vertex_groups}
        n_verts = len(obj.data.vertices)
        merged = [{} for _ in range(n_verts)]
        for v in obj.data.vertices:
            acc = merged[v.index]
            for g in v.groups:
                gname = idx_to_name.get(g.group, "")
                if gname not in bone_names:
                    continue
                target = nearest_kept_ancestor(gname, allow_jaw=allow_jaw)
                acc[target] = acc.get(target, 0.0) + g.weight

        obj.vertex_groups.clear()
        vg_cache = {}
        for vi, acc in enumerate(merged):
            tot = sum(acc.values())
            if tot <= 1e-6:
                acc = {"spine01": 1.0}
                tot = 1.0
            for bname, w in acc.items():
                nw = w / tot
                if nw < 0.001:
                    continue
                vg = vg_cache.get(bname)
                if vg is None:
                    vg = obj.vertex_groups.new(name=bname)
                    vg_cache[bname] = vg
                vg.add([vi], nw, "REPLACE")

    set_active(rig_obj)
    bpy.ops.object.mode_set(mode="EDIT")
    eb = rig_obj.data.edit_bones
    head_eb = eb["head"]
    for en in ("eye.L", "eye.R"):
        if en in eb:
            eb[en].parent = head_eb
    for b in list(eb):
        if b.name not in KEEP_BONES:
            eb.remove(b)
    bpy.ops.object.mode_set(mode="OBJECT")


def build_character(char_id, out_tex_dir, out_glb_dir=None, render_dir=None):
    cfg = CHARACTERS[char_id]
    print(f"\n=== Building Pixar Classmate v4: {char_id} ({cfg['display']}) ===")
    bpy.ops.wm.read_factory_settings(use_empty=True)

    body_obj = HumanService.create_human(macro_detail_dict=cfg["macro"])
    body_obj.name = f"{char_id}_body"

    for tname, weight in cfg["sculpt"].items():
        tpath = TargetService.target_full_path(tname)
        if tpath and os.path.exists(tpath):
            TargetService.load_target(body_obj, tpath, weight=weight)
    TargetService.bake_targets(body_obj)

    rig_obj = HumanService.add_builtin_rig(body_obj, "default_no_toes")
    rig_obj.name = f"{char_id}_rig"

    eyes_obj = HumanService.add_mhclo_asset(
        os.path.join(MPFB_USER, "eyes/high-poly/high-poly.mhclo"),
        body_obj, asset_type="Eyes", subdiv_levels=0,
    )
    eyes_obj.name = f"{char_id}_eyes"

    teeth_obj = HumanService.add_mhclo_asset(
        os.path.join(MPFB_USER, "teeth/teeth_shape01/teeth_shape01.mhclo"),
        body_obj, asset_type="Teeth", subdiv_levels=0,
    )
    teeth_obj.name = f"{char_id}_teeth"

    tongue_obj = HumanService.add_mhclo_asset(
        os.path.join(MPFB_USER, "tongue/tongue01/tongue01.mhclo"),
        body_obj, asset_type="Tongue", subdiv_levels=0,
    )
    tongue_obj.name = f"{char_id}_tongue"

    lm = measure_landmarks(body_obj)

    eye_uv_centers = strip_cornea_shells_and_get_eye_centers(eyes_obj)
    eye_img = make_pixar_eye_image(char_id, cfg["eye"], eye_uv_centers, out_tex_dir)
    eye_mat = make_pbr_material(f"{char_id}_eye_mat", image=eye_img, roughness=0.06, specular=0.88, coat=1.0)
    eyes_obj.data.materials.clear()
    eyes_obj.data.materials.append(eye_mat)
    set_active(eyes_obj)
    bpy.ops.object.shade_smooth()

    teeth_mat = make_pbr_material(f"{char_id}_teeth_mat", srgb_color=hex_to_srgb("#f4efe6"), roughness=0.25, specular=0.45)
    teeth_obj.data.materials.clear()
    teeth_obj.data.materials.append(teeth_mat)
    set_active(teeth_obj)
    bpy.ops.object.shade_smooth()

    tongue_mat = make_pbr_material(f"{char_id}_tongue_mat", srgb_color=hex_to_srgb("#c46363"), roughness=0.45, specular=0.30)
    tongue_obj.data.materials.clear()
    tongue_obj.data.materials.append(tongue_mat)
    set_active(tongue_obj)
    bpy.ops.object.shade_smooth()

    skin_img = paint_and_bake_pixar_skin(body_obj, char_id, cfg["skin"], lm, out_tex_dir)
    skin_mat = make_pbr_material(f"{char_id}_skin_mat", image=skin_img, roughness=0.54, specular=0.30)
    body_obj.data.materials.clear()
    body_obj.data.materials.append(skin_mat)
    set_active(body_obj)
    bpy.ops.object.shade_smooth()

    hair_obj = build_sculpted_pixar_hair(body_obj, rig_obj, char_id, cfg, lm)
    brows_obj, lashes_obj = build_sculpted_brows_and_lashes(body_obj, rig_obj, char_id, cfg, lm)
    top_obj, extra_clothes, waist_cut_z, wrist_x = build_classroom_wardrobe(body_obj, rig_obj, char_id, cfg, lm)

    build_facial_shapekeys(body_obj, brows_obj, lashes_obj, cfg)
    trim_body_to_half_visible_skin(body_obj, waist_cut_z, wrist_x, lm)

    skinned_objs = [body_obj, eyes_obj, teeth_obj, tongue_obj, hair_obj, brows_obj, lashes_obj, top_obj] + list(extra_clothes)
    clean_upper_body_rig(rig_obj, skinned_objs, body_obj, teeth_obj, tongue_obj, eyes_obj)

    bpy.ops.file.pack_all()

    if out_glb_dir:
        os.makedirs(out_glb_dir, exist_ok=True)
        glb_path = os.path.join(out_glb_dir, f"{char_id}.glb")
        bpy.ops.object.select_all(action="DESELECT")
        rig_obj.select_set(True)
        for o in skinned_objs:
            o.select_set(True)
        bpy.ops.export_scene.gltf(
            filepath=glb_path,
            export_format="GLB",
            use_selection=True,
            export_texcoords=True,
            export_normals=True,
            export_materials="EXPORT",
            export_image_format="WEBP",
            export_image_quality=88,
            export_morph=True,
            export_morph_normal=False,
            export_skins=True,
            export_yup=True,
            export_apply=False,
        )
        sz_kb = os.path.getsize(glb_path) / 1024.0
        print(f"  Exported {glb_path} ({sz_kb:.1f} KB)")

    if render_dir:
        render_qa_portraits(char_id, rig_obj, body_obj, brows_obj, lashes_obj, lm, render_dir)

    return lm


def render_qa_portraits(char_id, rig_obj, body_obj, brows_obj, lashes_obj, lm, render_dir):
    os.makedirs(render_dir, exist_ok=True)
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.resolution_x = 560
    scene.render.resolution_y = 560
    scene.render.resolution_percentage = 100
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Base Contrast"

    world = bpy.data.worlds.new("QAWorld")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = (*srgb_to_lin(hex_to_srgb("#ebd9c2")), 1.0)
    bg.inputs["Strength"].default_value = 0.30

    def add_light(lname, ltype, loc, rot_deg, energy, color, size=1.2):
        ld = bpy.data.lights.new(lname, type=ltype)
        ld.energy = energy
        ld.color = color
        if ltype == "AREA":
            ld.size = size
        lo = bpy.data.objects.new(lname, ld)
        bpy.context.collection.objects.link(lo)
        lo.location = loc
        lo.rotation_euler = Euler([math.radians(a) for a in rot_deg], "XYZ")
        return lo

    eye_z = lm["eye_l"].z
    add_light("Key", "AREA", (-1.10, -1.55, eye_z + 0.50), (68, 0, -34), 48, (1.0, 0.94, 0.85), size=1.3)
    add_light("Fill", "AREA", (1.25, -1.35, eye_z + 0.20), (78, 0, 40), 19, (0.86, 0.92, 1.0), size=1.8)
    add_light("Rim", "AREA", (0.55, 1.25, eye_z + 0.55), (118, 0, 155), 42, (1.0, 0.90, 0.76), size=1.1)

    cam_d = bpy.data.cameras.new("QACam")
    cam_d.lens = 54
    cam_o = bpy.data.objects.new("QACam", cam_d)
    bpy.context.collection.objects.link(cam_o)
    scene.camera = cam_o

    def aim_cam(loc, target):
        cam_o.location = Vector(loc)
        direction = Vector(target) - cam_o.location
        cam_o.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()

    def set_expr(weights, jaw_deg=0.0):
        for obj in (body_obj, brows_obj, lashes_obj):
            if obj and obj.data.shape_keys:
                for k in obj.data.shape_keys.key_blocks:
                    k.value = weights.get(k.name, 0.0)
        pb = rig_obj.pose.bones.get("jaw")
        if pb:
            pb.rotation_mode = "XYZ"
            pb.rotation_euler = Euler((math.radians(jaw_deg), 0.0, 0.0), "XYZ")
        bpy.context.view_layer.update()

    for sgn, side in [(1.0, "L"), (-1.0, "R")]:
        ua = rig_obj.pose.bones.get(f"upperarm01.{side}")
        la = rig_obj.pose.bones.get(f"lowerarm01.{side}")
        if ua:
            ua.rotation_mode = "XYZ"
            ua.rotation_euler = Euler((math.radians(8), 0.0, math.radians(-sgn * 28)), "XYZ")
        if la:
            la.rotation_mode = "XYZ"
            la.rotation_euler = Euler((math.radians(24), 0.0, math.radians(sgn * 14)), "XYZ")

    aim_cam((0.0, -1.04, eye_z - 0.06), (0.0, 0.0, eye_z - 0.09))
    set_expr({"smile": 0.52, "browUp": 0.08}, jaw_deg=0.0)
    scene.render.filepath = os.path.join(render_dir, f"{char_id}_half_smile.png")
    bpy.ops.render.render(write_still=True)

    aim_cam((0.05, -0.58, eye_z + 0.01), (0.0, -0.04, eye_z - 0.02))
    set_expr({"viseme_aa": 0.85, "smile": 0.18, "browUp": 0.34}, jaw_deg=7.5)
    scene.render.filepath = os.path.join(render_dir, f"{char_id}_speak_aa.png")
    bpy.ops.render.render(write_still=True)


def main():
    argv = sys.argv
    if "--" in argv:
        argv = argv[argv.index("--") + 1 :]
    else:
        argv = []
    ap = argparse.ArgumentParser()
    ap.add_argument("--chars", default="hana,clara,ken,liam")
    ap.add_argument("--tex-dir", default="/Users/kavi/.gemini/antigravity/brain/160a05f1-3ae0-442d-803d-541846e3a404/scratch/rehearsal_3d/textures")
    ap.add_argument("--glb-dir", default="/tmp/artico-vercel-preview/public/models/rehearsal")
    ap.add_argument("--render-dir", default="/Users/kavi/.gemini/antigravity/brain/160a05f1-3ae0-442d-803d-541846e3a404/scratch/rehearsal_3d/renders")
    args = ap.parse_args(argv)

    for cid in [c.strip() for c in args.chars.split(",") if c.strip()]:
        build_character(
            cid,
            out_tex_dir=args.tex_dir,
            out_glb_dir=args.glb_dir or None,
            render_dir=args.render_dir or None,
        )


if __name__ == "__main__":
    main()
