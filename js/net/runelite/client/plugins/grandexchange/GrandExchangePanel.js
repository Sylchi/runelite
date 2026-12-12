import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { MaterialTab } from '../../ui/components/materialtabs/MaterialTab.js';
import { MaterialTabGroup } from '../../ui/components/materialtabs/MaterialTabGroup.js';
import { GrandExchangeOffersPanel } from './GrandExchangeOffersPanel.js';
import { GrandExchangeSearchPanel } from './GrandExchangeSearchPanel.js';

export class GrandExchangePanel extends PluginPanel {
  display = new JPanel();
  tabGroup = new MaterialTabGroup(this.display);
  searchTab;
  searchPanel;
  offersPanel;

  static __fieldAnns = {
    searchPanel: { type: "GrandExchangeSearchPanel", anns: ["Getter"], ctor: () => GrandExchangeSearchPanel },
    offersPanel: { type: "GrandExchangeOffersPanel", anns: ["Getter"], ctor: () => GrandExchangeOffersPanel },
  };

  static __ctorParams = {
    2: [{ type: "GrandExchangeSearchPanel", ctor: () => GrandExchangeSearchPanel }, { type: "GrandExchangeOffersPanel", ctor: () => GrandExchangeOffersPanel }],
  };

  constructor(searchPanel, offersPanel) {
    super(false);
    (this.searchPanel = searchPanel);
    (this.offersPanel = offersPanel);
    setLayout(new BorderLayout());
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    let offersTab = new MaterialTab("Offers", this.tabGroup, offersPanel);
    (this.searchTab = new MaterialTab("Search", this.tabGroup, searchPanel));
    this.tabGroup.setBorder(new EmptyBorder(5, 0, 0, 0));
    this.tabGroup.addTab(offersTab);
    this.tabGroup.addTab(this.searchTab);
    this.tabGroup.select(offersTab);
    add(this.tabGroup, BorderLayout.NORTH);
    add(this.display, BorderLayout.CENTER);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GrandExchangePanel.__clinitDone) return;
    GrandExchangePanel.__clinitDone = true;
  }

  showSearch() {
    if (this.searchPanel.isShowing())
    {
      return;
    }
    this.tabGroup.select(this.searchTab);
    revalidate();
  }

}

