import { describe, expect, it } from "vitest";
import { hukukiTerimler } from "../kanunTerimleri";

describe("hukukiTerimler", () => {
  it.each([
    ["Eski kiracımdan altı yıl önceki kirayı isteyebilir miyim?", "zamanaşımı süresi"],
    ["Online aldığım ayakkabıyı beğenmedim", "mesafeli sözleşme"],
    ["Online aldığım ayakkabıyı beğenmedim", "cayma hakkı"],
    ["Ev sahibim depozitomu vermiyor", "güvence bedeli"],
    ["Haklı nedenle istifa ettim", "işçinin haklı nedenle derhal fesih hakkı"],
    ["Kıdem tazminatı alabilir miyim?", "1475 sayılı İş Kanunu kıdem tazminatı"],
    ["İşverenim beni kovdu", "iş sözleşmesinin işverence feshi"],
    ["Maaşıma icra geldi", "maaş haczi haczi caiz olmayan mallar"],
    ["Belediyenin imar planı kararının iptali için dava", "idari dava açma süresi iptal davası"],
  ])("%j → %j", (query, term) => {
    expect(hukukiTerimler(query)).toContain(term);
  });

  it("adds nothing to a query already in legal terms", () => {
    expect(hukukiTerimler("kiracının temerrüdü nedeniyle fesih")).toEqual([]);
    expect(hukukiTerimler("HMK 107")).toEqual([]);
  });

  it("does not repeat a term the query already has", () => {
    expect(hukukiTerimler("cayma hakkı süresi iade")).not.toContain("cayma hakkı");
  });
});
