## 硒添加对回肠组织转录组变化分析
有机硒组
### 表达差异基因分析展示
筛选标准 LFC=1  p<0.05
选择三组的并集展示，
STEM 也是使用并集分析


![test_annotationheatmap.png](../images/gut_microbes/1585374444800-32d27f79-d3de-42f8-9dea-b285fc01781d.png)
![ileum_go_EFG_20200218.png](../images/gut_microbes/1586226143931-6e80d8fd-ecee-46ce-b520-3c74a5c15b10.png)![ileum_kegg_EFG_20200218.png](../images/gut_microbes/1586226151674-9774c749-5762-4b6c-bd9b-698d3538920b.png)


### 基因表达趋势分析/剂量（时序）分析展示
A
![image.png](../images/gut_microbes/1585653710351-0020dcbe-51f5-448c-ab67-ceb8436f74e7.png)


B按照p值排序
![屏幕截图(1).jpg](../images/gut_microbes/1585653591571-b40a126d-2d08-487b-83e3-64623466cb9c.jpeg)


### GSEA分析
cluster 3 指的是图A中的第三种连续色块，即标号为9，颜色：蓝色。  8，9，10类同

1. cluster3

![huichang_2020-02-18_STEM_c3_gsva.png](../images/gut_microbes/1585374665771-736bbbe5-35d6-4d63-94b6-247bed9a360b.png)

2. cluster 8


![huichang_2020-02-18_STEM_c8_gsva.png](../images/gut_microbes/1585374691206-85955199-6db3-40ea-88a1-cb4d0bdd2fa3.png)

3. cluster 9

![huichang_2020-02-18_STEM_c9_gsva.png](../images/gut_microbes/1585374781453-2fe9e11b-8102-41c4-bf63-c14c841ac7ac.png)

4. cluster 10

![huichang_2020-02-18_STEM_c10_gsva.png](../images/gut_microbes/1585374800935-f96eaa96-a724-4842-8936-159409fb5d1f.png)
### WGCNA共表达分析、差异模块基因
使用全部基因

1.  网络构建

![huichang_2020-02-18_Step01_beta-value.png](../images/gut_microbes/1585371974729-79ef9e1e-0fa2-4105-9595-3fa70af29c09.png)
![huichang_2020-02-18_Step02_dendrogramAndModuleColors.png](../images/gut_microbes/1585372005569-68592d82-4a89-41d9-8a19-e55b506bb131.png)

2. 关联表型

![huichang_2020-02-18_Step04_filtered.Module-trait_rela.png](../images/gut_microbes/1585372072877-1aeff5b0-d10b-41c3-b0ab-b43d49aa1687.png)

3. 差异模块

![huichang_2020-02-18_Module Membership in_blue_module.png](../images/gut_microbes/1585372221336-5f3c4959-437a-4350-b210-87d49815b298.png)![huichang_2020-02-18_Module Membership in_brown_module.png](../images/gut_microbes/1585372222175-42d14320-685e-4bac-9d21-b683ffa5aea3.png)![huichang_2020-02-18_Module Membership in_green_module.png](../images/gut_microbes/1585372223042-40dce91b-0262-459f-8505-710e2a0bd138.png)

4. hub基因   Blue    Green     turquoise

![CytoscapeInput-edges-blue.png](../images/gut_microbes/1585372766775-f6eb531b-106a-449a-a829-99a5214c8e53.png)![CytoscapeInput-edges-green.png](../images/gut_microbes/1585372802317-eaf2ff43-7041-4760-a22b-44a73f8d77fb.png)![CytoscapeInput-edges-turquoise.png](../images/gut_microbes/1585373017514-c59c6a86-29d9-42f3-a135-742c98aab85a.png)
​

#### 显著模块的GSEA结果
分别对应Blue    Green   Brown  （turquoise模块仅一条）
![huichang_2020-02-18_WGCNA_blue_module_gsva.jpg](../images/gut_microbes/1585655965757-d4ebf21c-00c3-42f5-9523-ad931dfc547b.jpeg)![huichang_2020-02-18_WGCNA_green_module_gsva.jpg](../images/gut_microbes/1585656003689-5f2b5c76-04b0-4a56-af18-da9f21654550.jpeg)![huichang_2020-02-18_WGCNA_brown_module_gsva.jpg](../images/gut_microbes/1585656039289-e45496a6-f011-42a6-83b8-271ee0ebb447.jpeg)
​

​

无机硒   SS_SD **26个**  SS_SY   **993个**
### 差异表达基因
取差异基因的交集展示（不影响下面的分析，因为GO KEGG用的各自的差异基因）
![test_wujiGUnion_annotationheatmap_bak.png](../images/gut_microbes/1585802224171-e6f982d7-d5f2-4720-8744-72ada5563f53.png)
### GO、KEGG富集分析及蛋白作用网络分析
![ileum_go_DAG_20200218.png](../images/gut_microbes/1585373257446-abfd133e-98af-493d-8cf5-b64b8ac65d3b.png)![ileum_kegg_DAG_20200218.png](../images/gut_microbes/1585373267225-b2f26355-6d82-4c2a-91fc-b83fb0b01e0d.png)


 筛选了FDR< 0.2 的网络，过滤掉单个点
点：颜色映射Fold_Change(红色 ↑  蓝色↓) 
边：宽度映射ppi的 combined_score  （越高，蛋白互作之间的关系可信度越高）
​

![string_huichang_2020-02-18_DEG_SSSY.tsv.png](../images/gut_microbes/1585543343804-ce3eb8ce-568a-4ca0-bcc6-0762589d7081.png)
​

​

## 硒添加激活/关闭老龄蛋鸡回肠基因的动态分析
### 不同硒浓度下激活或关闭的基因
​

（热图）
​

### 蛋白互作网络ppi
开启：SY0.30   SY0.45
![string_huichang_2020-02-18_on_30.png](../images/gut_microbes/1585544335496-d971f143-46f5-4ae7-90da-f51b059adb2a.png)![string_huichang_2020-02-18_on_45.png](../images/gut_microbes/1585544346670-9ab8486e-e70b-4579-a959-063db1a69e01.png)
关闭： SY0.15    SY0.30   SY0.45
​

![string_huichang_2020-02-18_off_15_OFF.png](../images/gut_microbes/1585544412083-f1eb1e3c-06c8-4764-863c-6518a6f7905f.png)![string_huichang_2020-02-18_off_30_OFF.png](../images/gut_microbes/1585544407127-2e4bdde3-8e06-4fb4-aff8-1add901beac3.png)![string_huichang_2020-02-18_off_45_OFF.png](../images/gut_microbes/1585544416232-f0650f92-b3fd-4f28-81cb-2a65c555cad9.png)
## 硒与抗氧化、衰老基因、硒蛋白表达网路的关联
（**图片的顺序均按照**：  氧化-衰老-硒蛋白）

1. 热图

![huichang_20200328_oxidation.png](../images/gut_microbes/1585383044118-8a9ecb65-530a-441b-81b8-e1a50b29d013.png)![huichang_20200328_age_rela.png](../images/gut_microbes/1585383057939-9df9a02f-3cc4-458f-a5c5-b11376c9a617.png)


![huichang_20200328_se_protein_.png](../images/gut_microbes/1585382743089-342b3906-7e09-417c-a2a7-279711e2fbbf.png)

2. GSEA结果：

应该根据不同组之间的差别，来看具体的通路。


![huichang_2020-02-18_oxidation_rela_module_gsva.png](../images/gut_microbes/1585373607530-ea8e2260-fae8-4a5c-9a06-add35e38c1ab.png)![huichang_2020-02-18_age_related_module_gsva.png](../images/gut_microbes/1585373585108-7cae8eb8-d446-4c44-a93f-741380afcefc.png)![huichang_2020-02-18_Se_pro_module_gsva.png](../images/gut_microbes/1585382154270-8952cdd5-c9da-4c3e-b805-beb2c03f923d.png)
## 转录组与微生物组关联分析
### 回肠Se沉积与微生物生物的关联
 ![huichang_datraits_otu_20200218.png](../images/gut_microbes/1585381728819-9b45783c-1f36-4c55-b67f-346434934d70.png)
### GSEA通路与微生物丰度的关联
#### CCA 重新筛选Path之后
模型解释度：0.7229 -> **0.2691613**
模型p值：千分之五
显著的解释变量：positive.regulation.of.inflammatory.response*、leukocyte.migration*

- [x] 注意： **仅一轴显著**






| **CCA1** |   CCA2 | name |
| --- | --- | --- |
| -0.59341678 | 0.296142543 | triglyceride.metabolic.process* |
| -0.56998839  | 0.272981899  | fatty.acid.catabolic.process* |
| -0.30648470  | 0.008447032 | aging* |
| 0.07067366  | -0.795862309   | response.to.carbohydrate |
|  -0.28969577 | 0.295891881                      | brush.border* |
| 0.60145500 | -0.082916328 | Se_composition |
| 0.10112833 | -0.009078397  | positive.regulation.of.wnt.signaling.pathway |



![ileum_20200218_CCA_refined_gradients.png](../images/gut_microbes/1585389251772-6f962198-f075-44fb-ab16-d86bf01da46d.png)
二型标尺    Scaling 2




![image.png](../images/gut_microbes/1585388045406-d8d7048b-af72-4158-8579-5c04bcf26af3.png)
带样方信息


#### HALLA 结果
![halla_ALLgsva_dmic_0322.png](../images/gut_microbes/1585389423631-5a381950-d9a0-4e67-8ca3-2bfd76e8f983.png)
### 开启/关闭基因与微生物丰度的关联

1. OFF 约150个基因，spearman 相关（ 可能是NA过多，无法计算p值  corr 可以，但是图片大，包含过多缺失值）

![image.png](../images/gut_microbes/1585536539841-514ecceb-3faf-460a-8f42-e6a6b134c70e.png)
### 硒蛋白、抗氧化、衰老基因与微生物丰度的关联
​


1. GSEA 结果不适合CCA
1. 基因太多了，直接相关分析画热图行不通
