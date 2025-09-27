import React from "react";
import {View, Text, TextInput, Pressable, ActivityIndicator, StyleSheet, Keyboard} from "react-native";

function onlyDigits(v){
    return String(v || "").replace(/\D/g, "");
}

function isValidCep(v){
    return onlyDigits(v).length === 8;
}

function formatCepMask(v){
    const d = onlyDigits(v).slice(0, 8);
    if (d.length <= )
}