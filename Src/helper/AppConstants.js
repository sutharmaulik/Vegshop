import React from "react";
import {
  Dimensions,
  Platform,
  StatusBar,
  
} from "react-native";
import DeviceInfo, { getUniqueId, getTimezone } from "react-native-device-info";

const { width, height } = Dimensions.get("window");
console.log("Dimensions", Dimensions.get("window"));
const guidelineBaseWidth = 350;
const guidelineBaseHeight = 680;

const scale = (size) => (width / guidelineBaseWidth) * size;
const verticalScale = (size) => (height / guidelineBaseHeight) * size;
const moderateScale = (size, factor = 0.5) =>
  size + (scale(size) - size) * factor;

export { scale, verticalScale, moderateScale };
export const DeviceID = getUniqueId;
export const DeviceName = DeviceInfo.getDeviceName();
export const Timezone = getTimezone;
export var countryname = "";





const deviceHeight =
  (Dimensions.get("window").height >= 812
    ? Dimensions.get("window").height
    : Dimensions.get("window").height) * 0.01;
console.log("Diamntion", Dimensions.get("window").height);
const deviceWidth = Dimensions.get("window").width * 0.01;
const statusBarHeight =
  Platform.OS === "ios"
    ? Dimensions.get("window").height >= 812
      ? 60
      : 30
    : StatusBar.currentHeight;

export function getDeviceHeight(heightInPercentage, includeStatusbar) {
  return includeStatusbar
    ? statusBarHeight + deviceHeight * heightInPercentage
    : deviceHeight * heightInPercentage;
}
export function getDeviceWidth(widthInPercentage) {
  return deviceWidth * widthInPercentage;
}

export function isiPhoneX() {
  return Dimensions.get("window").height >= 812 ? true : false;
}

export const colorConst = {
gray:'#888888'
}
