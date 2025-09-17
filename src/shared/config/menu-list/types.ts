import { Component } from 'vue'

export type TMenuItem = {
  id: string;
  name?: string;
  icon : string | Component;
  label: string;
}

export type TMenuList = TMenuItem[];
