import { defineComponent, computed, openBlock, createElementBlock, createVNode, unref, normalizeStyle, withCtx, createTextVNode, toDisplayString, createElementVNode, createCommentVNode } from "vue";
import { Avatar } from "ant-design-vue";
import { nameToColor } from "./util.js";
import { SizeEnum } from "./interface.js";
const _hoisted_1 = { class: "zsui-user" };
const _hoisted_2 = { class: "zsui-user__name" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  props: {
    username: String,
    showText: {
      type: Boolean,
      default: true
    },
    size: {
      type: String
    }
  },
  setup(__props) {
    const props = __props;
    const avatarSizeMap = {
      [SizeEnum.SMALL]: 20,
      [SizeEnum.DEFAULT]: 24,
      [SizeEnum.XLARGE]: 80
    };
    const avatarLineHeightMap = {
      [SizeEnum.SMALL]: 20,
      [SizeEnum.DEFAULT]: 20,
      [SizeEnum.XLARGE]: 80
    };
    const fontSizeMap = {
      [SizeEnum.SMALL]: 12,
      [SizeEnum.DEFAULT]: 12,
      [SizeEnum.XLARGE]: 24
    };
    const sizeRef = computed(() => props.size || SizeEnum.DEFAULT);
    const slicedName = computed(() => {
      var _a;
      return (_a = props.username) == null ? void 0 : _a.slice(-2);
    });
    const avatarSize = computed(() => avatarSizeMap[sizeRef.value]);
    const textStyle = computed(() => ({
      fontSize: `${fontSizeMap[sizeRef.value]}px`,
      lineHeight: `${avatarLineHeightMap[sizeRef.value]}px`
    }));
    const avatarStyle = computed(() => ({
      fontSize: `${fontSizeMap[sizeRef.value]}px`,
      background: nameToColor(props.username)
    }));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", _hoisted_1, [
        createVNode(unref(Avatar), {
          size: avatarSize.value,
          class: "zsui-user__avatar",
          style: normalizeStyle(avatarStyle.value)
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString(slicedName.value), 1)
          ]),
          _: 1
        }, 8, ["size", "style"]),
        __props.showText ? (openBlock(), createElementBlock("span", {
          key: 0,
          class: "zsui-user__namewrap",
          style: normalizeStyle(textStyle.value)
        }, [
          createElementVNode("span", _hoisted_2, toDisplayString(__props.username), 1)
        ], 4)) : createCommentVNode("", true)
      ]);
    };
  }
});
export {
  _sfc_main as default
};
