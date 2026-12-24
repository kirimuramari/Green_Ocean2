import { Purchased} from "@/types/types";
import { Column } from "@/components/TableView";
import { ColorNameWithPreview } from "../color/ColorNameWithPreview";

type PreviewInfo = {
  imageUrl:string;
  x: number;
  y: number;
  width: number;
  height: number;
};

type CreatePurchasedColumnsProps = {
    isDesktop:boolean
     onPreviewShow: (info: PreviewInfo) => void;
  onPreviewHide: () => void;
};

export function CreatePurchasedColumns({
    isDesktop,
    onPreviewShow,
    onPreviewHide
}: CreatePurchasedColumnsProps): Column<Purchased>[] {
    
return [
    {
        id:"コード",
        key: "コード", 
        header: "コード",
         width: isDesktop ? "10%" : "15%",
    },
    {
        id:"商品名",
        key: "商品名",
         header: "商品名",
          width: isDesktop ? "22%" : "25%" ,
          render:(
                    item:Purchased,
                    index: number,
                    isLastRow:boolean,

                  ) => (
                    <ColorNameWithPreview
                    item={item}
                    isDesktop={isDesktop}
                    onPreviewShow={onPreviewShow}
                    onPreviewHide={onPreviewHide}
                   />
                  ),
    },
    {
        id:"フリガナ",
       key: "フリガナ",
        header: "フリガナ",
         width: isDesktop ? "22%" : "25%",
    },
    {
        id:"セット名",
        key: "セット名",
         header: "セット名",
          width: isDesktop ? "22%" : "25%" 
    },
              {
                id:"種類",
                key:"種類",
                header:"種類",
                width:isDesktop ? "8%" : "10%",
               },

];
}