export const contentData = {
  zh: {
    // Page title and meta
    title: "Centargo + Smart protocol 智能化One-Stop-shop CT心脑血管联合扫描实现低碘辐射剂量方案：前瞻性对照研究",
    subtitle: "前瞻性对照研究",
    confidential: "保密文件",

    // Navigation
    nav: {
      home: "首页",
      background: "研究背景与创新性", 
      methodology: "研究类型",
      workflow: "研究流程",
      management: "项目流程及管理",
      safety: "安全性与偏倚评估",
      ethics: "伦理与可行性",
      innovation: "创新点总结与预期成果",
      outcomes: "预期成果",
      references: "参考文献"
    },

    // UI Elements
    ui: {
      languageToggle: "语言切换",
      menu: "菜单",
      close: "关闭",
      next: "下一页",
      previous: "上一页",
      readMore: "阅读更多",
      collapse: "收起",
      expand: "展开",
      backToTop: "返回顶部"
    },

    // Content sections
    sections: {
      background: {
        title: "一、研究背景与创新性",
        content: "传统的头颈和冠状动脉CT联合扫描虽然在诊断多血管床病变方面具有重要作用，但存在辐射剂量高（平均超过12.5 mSv）和对比剂用量大（100-120 mL）的问题，以及流程效率低下等问题。当前，医学影像技术的不断进步，推动了一站式CT扫描技术的发展，为降低辐射暴露和对比剂剂量、提升检查效率提供了可行路径。",
        innovations: {
          title: "本研究创新性地整合了三大关键技术：",
          items: [
            {
              title: "Centargo智能注射器",
              description: "基于多通道的管路、活塞式注射泵，和信息化的功能，Centargo可实现面向灌注等高流速应用中提供稳定的高流速应用。该系统还能够降低蠕动泵注射器在注射过程中的人为误差，改善了对比剂注射过程中的人为误差，提升操作规范性。"
            },
            {
              title: "Smart Protocol",
              description: "Centargo智能注射器的Smart protocol技术基于IDR/IDL/PAT和可根据管电压自动调整流速的一站式CT扫描技术，可显著优化对比剂的使用量（降低20.2%）。传统的对比剂注射常采用固定剂量法，这可能导致剂量不足或过量，从而影响成像质量和患者安全。"
            },
            {
              title: "Radimetrics技术", 
              description: "对于one-stop-shop的联合扫描模式，虽然大大提升了效率和心脑血管病变诊断检查质量，但对于多次曝光和注射所造成的辐射剂量不可避免，我们采用辐射剂量管理系统Radimetrics进行相应辐射剂量评估，采用蒙特卡罗模拟方法，可以精确评估患者的SSDE（Size-specific Dose Estimates）和器官剂量。"
            }
          ]
        }
      },
      methodology: {
        title: "二、研究类型",
        type: "前瞻性队列研究",
        hypothesis: {
          title: "假设构建", 
          content: "相比于传统的头颈和冠状动脉CT联合扫描方案，采用Centargo智能注射器结合Smart Protocol和Radimetrics剂量评估的一站式CT心脑血管联合扫描方案能够在保证诊断图像质量的前提下，显著降低辐射剂量和对比剂用量，提升扫描效率和患者安全性。"
        },
        outcomes: {
          primary: {
            title: "主要结局指标（Primary Outcomes）",
            items: [
              "辐射剂量降低程度：通过Radimetrics系统精确测量并比较两组患者的有效剂量（mSv）和器官剂量",
              "对比剂用量减少程度：记录并比较两组患者的碘对比剂总用量（mL和mgI/kg）",
              "图像质量评估：采用5分制主观评分和客观CNR、SNR测量评估图像诊断质量"
            ]
          },
          secondary: {
            title: "次要结局指标（Secondary Outcomes）",
            items: [
              "扫描效率：记录总扫描时间、患者准备时间、图像重建时间",
              "患者舒适度和满意度：通过问卷调查评估患者的主观体验",
              "操作便利性：评估技术人员对新方案的接受度和操作难度",
              "成本效益分析：计算每例检查的综合成本（包括设备使用、对比剂、人力等成本）",
              "不良事件发生率：记录对比剂过敏、外渗等不良事件的发生情况"
            ]
          }
        }
      }
    },

    // Footer
    footer: {
      copyright: "© 2024 CT心血管研究项目。保密文件，未经授权不得传播。",
      contact: "联系我们",
      version: "版本 1.0"
    }
  },

  en: {
    // Page title and meta  
    title: "Centargo + Smart Protocol Intelligent One-Stop-Shop CT Cardiovascular Combined Scanning for Low Iodine Radiation Dose Protocol: A Prospective Controlled Study",
    subtitle: "A Prospective Controlled Study",
    confidential: "Keep In Confidential",

    // Navigation
    nav: {
      home: "Home",
      background: "Research Background & Innovation",
      methodology: "Research Methodology", 
      workflow: "Research Workflow",
      management: "Project Management",
      safety: "Safety & Bias Assessment",
      ethics: "Ethics & Feasibility",
      innovation: "Innovation Summary & Expected Outcomes",
      outcomes: "Expected Results",
      references: "References"
    },

    // UI Elements
    ui: {
      languageToggle: "Language Toggle",
      menu: "Menu",
      close: "Close", 
      next: "Next",
      previous: "Previous",
      readMore: "Read More",
      collapse: "Collapse",
      expand: "Expand",
      backToTop: "Back to Top"
    },

    // Content sections
    sections: {
      background: {
        title: "I. Research Background & Innovation",
        content: "Traditional combined head-neck and coronary artery CT scanning, while important for diagnosing multi-vascular bed lesions, faces challenges including high radiation doses (averaging over 12.5 mSv), large contrast agent volumes (100-120 mL), and workflow inefficiency. Current advances in medical imaging technology have driven the development of one-stop-shop CT scanning techniques, providing viable pathways for reducing radiation exposure and contrast agent doses while improving examination efficiency.",
        innovations: {
          title: "This study innovatively integrates three key technologies:",
          items: [
            {
              title: "Centargo Smart Injector",
              description: "Based on multi-channel tubing, piston-type injection pumps, and informatized functionality, Centargo can provide stable high-flow applications for perfusion and other high-flow-rate applications. This system also reduces human errors in peristaltic pump injectors during injection, improving operational standardization in contrast agent injection processes."
            },
            {
              title: "Smart Protocol",
              description: "Centargo smart injector's Smart Protocol technology, based on IDR/IDL/PAT and automatic flow rate adjustment according to tube voltage for one-stop-shop CT scanning, can significantly optimize contrast agent usage (20.2% reduction). Traditional contrast injection often uses fixed-dose methods, which may lead to insufficient or excessive doses, affecting imaging quality and patient safety."
            },
            {
              title: "Radimetrics Technology",
              description: "For the one-stop-shop combined scanning mode, while greatly improving efficiency and cardiovascular diagnostic quality, radiation dose from multiple exposures and injections is inevitable. We use the Radimetrics radiation dose management system for corresponding radiation dose assessment, employing Monte Carlo simulation methods to accurately evaluate patients' SSDE (Size-specific Dose Estimates) and organ doses."
            }
          ]
        }
      },
      methodology: {
        title: "II. Research Methodology",
        type: "Prospective Cohort Study",
        hypothesis: {
          title: "Hypothesis Construction",
          content: "Compared to traditional combined head-neck and coronary artery CT scanning protocols, the one-stop-shop CT cardiovascular combined scanning protocol using Centargo smart injector combined with Smart Protocol and Radimetrics dose assessment can significantly reduce radiation dose and contrast agent usage while maintaining diagnostic image quality, improving scanning efficiency and patient safety."
        },
        outcomes: {
          primary: {
            title: "Primary Outcomes",
            items: [
              "Radiation dose reduction: Precise measurement and comparison of effective dose (mSv) and organ dose between two groups using Radimetrics system",
              "Contrast agent reduction: Recording and comparing total iodine contrast agent usage (mL and mgI/kg) between two groups",
              "Image quality assessment: Using 5-point subjective scoring and objective CNR, SNR measurements to evaluate diagnostic image quality"
            ]
          },
          secondary: {
            title: "Secondary Outcomes", 
            items: [
              "Scanning efficiency: Recording total scan time, patient preparation time, image reconstruction time",
              "Patient comfort and satisfaction: Evaluating patient subjective experience through questionnaire surveys",
              "Operational convenience: Assessing technical staff acceptance and operational difficulty of the new protocol",
              "Cost-benefit analysis: Calculating comprehensive cost per examination (including equipment use, contrast agents, labor costs)",
              "Adverse event incidence: Recording occurrence of adverse events such as contrast agent allergies and extravasation"
            ]
          }
        }
      }
    },

    // Footer
    footer: {
      copyright: "© 2024 CT Cardiovascular Research Project. Confidential document, unauthorized distribution prohibited.",
      contact: "Contact Us", 
      version: "Version 1.0"
    }
  }
};