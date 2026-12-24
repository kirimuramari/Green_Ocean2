import { BackButton } from "@/components/BackButton";
import { SortSelector } from "@/components/common/SortSelector";
import { ListStatus } from "@/components/ListStatus";
import { TableView } from "@/components/TableView";
import { CreatePurchasedColumns } from "@/components/Purchased/createPurchasedColumns";
import { sortItems } from "@/features/sort/sortItems";
import { SortKey } from "@/features/sort/sortTypes";
import { usePurchasedList } from "@/hooks/purchased/usePurchasedList";
import { formStyles } from "@/theme/formStyles";
import { isDesktop } from "@/theme/isDesktop";
import {  useEffect, useState } from "react";
import { ScrollView, Text, View,Image,StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type PreviewInfo = {
  imageUrl: string;
  x:number;
  y:number;
  width:number;
  height:number;
};
export default function Purchased() {

  const [sortKey, setSortKey] = useState<SortKey>("codeAsc");
  const [preview, setPreview] = useState<PreviewInfo | null>(null);
  const [previewPosition, setPreviewPosition] = useState({
  left:0,
  top:0,
});
  
  const sortOption: SortKey[] = [
    "codeAsc",
    "codeDsc",
    "nameAsc",
    "nameDsc",
    "setNameAsc",
    "setNameDsc",
  ];

  const {
    data,loading,
  } = usePurchasedList();
  //画像プレビューの表示計算
  useEffect(() => {
    if (!preview) return;

    const previewWidth = 220;
    const previewHeight = 220;
    const gap = 8;

    const viewportWidth =
    typeof window !== "undefined" ? window.innerWidth : 1024;
     
    const viewportHeight = window.innerHeight;

    let left = preview.x;
    let top = preview.y + preview.height + gap;

    //右端からはみ出す場合
    if (left + previewWidth > viewportWidth - gap) {
      left = viewportWidth - previewWidth - gap;
    }

  //下端からはみ出す場合
  if (top + previewHeight > viewportHeight - gap) {
    top = preview.y - previewHeight - gap;
  }
  //画面内に収める
  top = Math.max(gap,top);
  left = Math.max(gap,left);

  setPreviewPosition({ left,top});
  },[preview]);

  const purchasedColumns = CreatePurchasedColumns({
    isDesktop,
    onPreviewShow: setPreview,
    onPreviewHide:() => setPreview(null),
  });
  
  const sortedPurchased = sortItems(data, sortKey);
  return (
    <View style={styles.screen}>

    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <ListStatus
        loading={loading}
        hasData={data.length > 0}
        emptyMessage="購入品がありません。"
      />
      <SafeAreaView style={formStyles.container}>
        <View style={formStyles.header}>
          <BackButton />

          <Text style={formStyles.title}>購入品</Text>
          <SortSelector
            value={sortKey}
            onChange={setSortKey}
            option={sortOption}
          />
        </View>
        <TableView
          data={sortedPurchased}
          columns={purchasedColumns}
          isDesktop={isDesktop}
          rowKey={(item) => item.番号}
        />
      </SafeAreaView>
    </ScrollView>
    {isDesktop && preview && (
          <View
          pointerEvents="none"
          style={[
            styles.preview,
            {
              left:previewPosition.left,
              top:previewPosition.top,
            },
          ]}
          >
            <Image
            source={{ uri:preview.imageUrl}}
            resizeMode="contain"
            style={styles.previewImage}
            />
            </View>
        )}
    </View>
  );
}
const styles = StyleSheet.create({
  screen: {
    flex:1,
    position:"relative",
  backgroundColor:"#FFFFFF",
  },
  preview:{
    position:"absolute",
    width:220,
    height:220,
    padding:8,
    backgroundColor:"#FFFFFF",
    borderWidth:1,
    borderColor:"#DDDDDD",
    borderRadius:6,
    zIndex:10000,
    elevation:10,
  },
  previewImage:{
    width:"100%",
    height:"100%",
  },
});
