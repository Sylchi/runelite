import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GrandExchangeItemPanel } from './GrandExchangeItemPanel.js';
import { GrandExchangeItems } from './GrandExchangeItems.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { RuneLiteConfig } from '../../config/RuneLiteConfig.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ItemStats } from '../../game/ItemStats.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { IconTextField } from '../../ui/components/IconTextField.js';
import { PluginErrorPanel } from '../../ui/components/PluginErrorPanel.js';
import { AsyncBufferedImage } from '../../util/AsyncBufferedImage.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { GrandExchangePlugin } from './GrandExchangePlugin.js';

export class GrandExchangeSearchPanel extends JPanel {
  static __f_ERROR_PANEL_done = false;
  static get ERROR_PANEL() {
    if (!GrandExchangeSearchPanel.__f_ERROR_PANEL_done) { GrandExchangeSearchPanel.__f_ERROR_PANEL_done = true; GrandExchangeSearchPanel.__f_ERROR_PANEL = "ERROR_PANEL"; }
    return GrandExchangeSearchPanel.__f_ERROR_PANEL;
  }
  static set ERROR_PANEL(v) { GrandExchangeSearchPanel.__f_ERROR_PANEL = v; GrandExchangeSearchPanel.__f_ERROR_PANEL_done = true; }
  static __f_RESULTS_PANEL_done = false;
  static get RESULTS_PANEL() {
    if (!GrandExchangeSearchPanel.__f_RESULTS_PANEL_done) { GrandExchangeSearchPanel.__f_RESULTS_PANEL_done = true; GrandExchangeSearchPanel.__f_RESULTS_PANEL = "RESULTS_PANEL"; }
    return GrandExchangeSearchPanel.__f_RESULTS_PANEL;
  }
  static set RESULTS_PANEL(v) { GrandExchangeSearchPanel.__f_RESULTS_PANEL = v; GrandExchangeSearchPanel.__f_RESULTS_PANEL_done = true; }
  static __f_MAX_SEARCH_ITEMS_done = false;
  static get MAX_SEARCH_ITEMS() {
    if (!GrandExchangeSearchPanel.__f_MAX_SEARCH_ITEMS_done) { GrandExchangeSearchPanel.__f_MAX_SEARCH_ITEMS_done = true; GrandExchangeSearchPanel.__f_MAX_SEARCH_ITEMS = 100; }
    return GrandExchangeSearchPanel.__f_MAX_SEARCH_ITEMS;
  }
  static set MAX_SEARCH_ITEMS(v) { GrandExchangeSearchPanel.__f_MAX_SEARCH_ITEMS = v; GrandExchangeSearchPanel.__f_MAX_SEARCH_ITEMS_done = true; }
  constraints = new GridBagConstraints();
  cardLayout = new CardLayout();
  clientThread;
  itemManager;
  executor;
  runeLiteConfig;
  grandExchangePlugin;
  searchBar = new IconTextField();
  searchItemsPanel = new JPanel();
  centerPanel = new JPanel(this.cardLayout);
  errorPanel = new PluginErrorPanel();

  static __ctorParams = {
    5: [{ type: "ClientThread", ctor: () => ClientThread }, { type: "ItemManager", ctor: () => ItemManager }, { type: "ScheduledExecutorService" }, { type: "RuneLiteConfig" }, { type: "GrandExchangePlugin", ctor: () => GrandExchangePlugin }],
  };

  constructor(clientThread, itemManager, executor, runeLiteConfig, grandExchangePlugin) {
    super(...arguments);
    (this.clientThread = clientThread);
    (this.itemManager = itemManager);
    (this.executor = executor);
    (this.runeLiteConfig = runeLiteConfig);
    (this.grandExchangePlugin = grandExchangePlugin);
    setLayout(new BorderLayout());
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    let container = new JPanel();
    container.setLayout(new BorderLayout(5, 5));
    container.setBorder(new EmptyBorder(10, 10, 10, 10));
    container.setBackground(ColorScheme.DARK_GRAY_COLOR);
    this.searchBar.setIcon(IconTextField.Icon.SEARCH);
    this.searchBar.setPreferredSize(new Dimension(100, 30));
    this.searchBar.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.searchBar.setHoverBackgroundColor(ColorScheme.DARK_GRAY_HOVER_COLOR);
    this.searchBar.addActionListener((e) => executor.execute(() => this.priceLookup(false)));
    this.searchBar.addClearListener(__mref(this, "updateSearch"));
    this.searchItemsPanel.setLayout(new GridBagLayout());
    this.searchItemsPanel.setBackground(ColorScheme.DARK_GRAY_COLOR);
    (this.constraints.fill = GridBagConstraints.HORIZONTAL);
    (this.constraints.weightx = 1);
    (this.constraints.gridx = 0);
    (this.constraints.gridy = 0);
    let wrapper = new JPanel(new BorderLayout());
    wrapper.setBackground(ColorScheme.DARK_GRAY_COLOR);
    wrapper.add(this.searchItemsPanel, BorderLayout.NORTH);
    let resultsWrapper = new JScrollPane(wrapper);
    resultsWrapper.setBackground(ColorScheme.DARK_GRAY_COLOR);
    resultsWrapper.getVerticalScrollBar().setPreferredSize(new Dimension(12, 0));
    resultsWrapper.getVerticalScrollBar().setBorder(new EmptyBorder(0, 5, 0, 0));
    resultsWrapper.setVisible(false);
    let errorWrapper = new JPanel(new BorderLayout());
    errorWrapper.setBackground(ColorScheme.DARK_GRAY_COLOR);
    errorWrapper.add(this.errorPanel, BorderLayout.NORTH);
    this.errorPanel.setContent("Grand Exchange Search", "Here you can search for an item by its name to find price information.");
    this.centerPanel.add(resultsWrapper, GrandExchangeSearchPanel.RESULTS_PANEL);
    this.centerPanel.add(errorWrapper, GrandExchangeSearchPanel.ERROR_PANEL);
    this.cardLayout.show(this.centerPanel, GrandExchangeSearchPanel.ERROR_PANEL);
    container.add(this.searchBar, BorderLayout.NORTH);
    container.add(this.centerPanel, BorderLayout.CENTER);
    add(container, BorderLayout.CENTER);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GrandExchangeSearchPanel.__clinitDone) return;
    GrandExchangeSearchPanel.__clinitDone = true;
  }

  priceLookup(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.priceLookup$1(...__args);
      if (typeof __args[0] === 'boolean') return this.priceLookup$1(...__args);
    }
  }

  priceLookup$1(item) {
    this.searchBar.setText(item);
    this.executor.execute(() => this.priceLookup(true));
  }

  priceLookup$1(exactMatch) {
    if ((!this.updateSearch()))
    {
      return;
    }
    let result = this.itemManager.search(this.searchBar.getText());
    if (__isEmpty(result))
    {
      this.searchBar.setIcon(IconTextField.Icon.ERROR);
      this.errorPanel.setContent("No results found.", "No items were found with that name, please try again.");
      this.cardLayout.show(this.centerPanel, GrandExchangeSearchPanel.ERROR_PANEL);
      this.searchBar.setEditable(true);
      return;
    }
    this.clientThread.invokeLater(() => this.processResult(result, this.searchBar.getText(), exactMatch));
  }

  updateSearch() {
    let lookup = this.searchBar.getText();
    if (Strings.isNullOrEmpty(lookup))
    {
      this.searchItemsPanel.removeAll();
      SwingUtilities.invokeLater(__mref(this.searchItemsPanel, "updateUI"));
      return false;
    }
    this.searchItemsPanel.removeAll();
    this.searchBar.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.searchBar.setEditable(false);
    this.searchBar.setIcon(IconTextField.Icon.LOADING);
    return true;
  }

  processResult(result, lookup, exactMatch) {
    let itemsList = new ArrayList();
    this.cardLayout.show(this.centerPanel, GrandExchangeSearchPanel.RESULTS_PANEL);
    let count = 0;
    let useActivelyTradedPrice = this.runeLiteConfig.useWikiItemPrices();
    for (const item of result)
    {
      let itemId = item.getId();
      let itemComp = this.itemManager.getItemComposition(itemId);
      if ((!itemComp.isGeTradeable()))
      {
        continue;
      }
      if (((count++) > GrandExchangeSearchPanel.MAX_SEARCH_ITEMS))
      {
        break;
      }
      let itemStats = this.itemManager.getItemStats(itemId);
      let itemPrice = (useActivelyTradedPrice ? this.itemManager.getWikiPrice(item) : item.getPrice());
      let itemLimit = ((itemStats != null) ? itemStats.getGeLimit() : 0);
      let haPrice = itemComp.getHaPrice();
      let itemImage = this.itemManager.getImage(itemId);
      itemsList.add(new GrandExchangeItems(itemImage, item.getName(), itemId, itemPrice, haPrice, itemLimit));
      if ((exactMatch && __eqIgnoreCase(item.getName(), lookup)))
      {
        break;
      }
    }
    SwingUtilities.invokeLater(() => {
      let index = 0;
      for (const item of itemsList)
      {
        let panel = new GrandExchangeItemPanel(this.grandExchangePlugin, item.getIcon(), item.getName(), item.getItemId(), item.getGePrice(), item.getHaPrice(), item.getGeItemLimit());
        if (((index++) > 0))
        {
          let marginWrapper = new JPanel(new BorderLayout());
          marginWrapper.setBackground(ColorScheme.DARK_GRAY_COLOR);
          marginWrapper.setBorder(new EmptyBorder(5, 0, 0, 0));
          marginWrapper.add(panel, BorderLayout.NORTH);
          this.searchItemsPanel.add(marginWrapper, this.constraints);
        }
        else
        {
          this.searchItemsPanel.add(panel, this.constraints);
        }
        (this.constraints.gridy++);
      }
      if ((!exactMatch))
      {
        this.searchItemsPanel.requestFocusInWindow();
      }
      this.searchBar.setEditable(true);
      if ((!__isEmpty(itemsList)))
      {
        this.searchBar.setIcon(IconTextField.Icon.SEARCH);
      }
});
  }

}

