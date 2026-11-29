import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { TCartItem } from "@/hooks/use-cartstore";

type Props = {
  item: TCartItem;
};

const OrderItem = ({ item }: Props) => {
  return (
    <View>
      <Text>
        {item.dish.name} - {item.quantity}
      </Text>
    </View>
  );
};

export default OrderItem;

const styles = StyleSheet.create({});
