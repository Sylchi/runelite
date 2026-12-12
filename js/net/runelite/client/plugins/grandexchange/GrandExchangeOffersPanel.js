import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GrandExchangeOfferSlot } from './GrandExchangeOfferSlot.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { GrandExchangeOffer } from '../../../api/GrandExchangeOffer.js';
import { GrandExchangeOfferState } from '../../../api/GrandExchangeOfferState.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { PluginErrorPanel } from '../../ui/components/PluginErrorPanel.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { GrandExchangePlugin } from './GrandExchangePlugin.js';

export class GrandExchangeOffersPanel extends JPanel {
  static __f_ERROR_PANEL_done = false;
  static get ERROR_PANEL() {
    if (!GrandExchangeOffersPanel.__f_ERROR_PANEL_done) { GrandExchangeOffersPanel.__f_ERROR_PANEL_done = true; GrandExchangeOffersPanel.__f_ERROR_PANEL = "ERROR_PANEL"; }
    return GrandExchangeOffersPanel.__f_ERROR_PANEL;
  }
  static set ERROR_PANEL(v) { GrandExchangeOffersPanel.__f_ERROR_PANEL = v; GrandExchangeOffersPanel.__f_ERROR_PANEL_done = true; }
  static __f_OFFERS_PANEL_done = false;
  static get OFFERS_PANEL() {
    if (!GrandExchangeOffersPanel.__f_OFFERS_PANEL_done) { GrandExchangeOffersPanel.__f_OFFERS_PANEL_done = true; GrandExchangeOffersPanel.__f_OFFERS_PANEL = "OFFERS_PANEL"; }
    return GrandExchangeOffersPanel.__f_OFFERS_PANEL;
  }
  static set OFFERS_PANEL(v) { GrandExchangeOffersPanel.__f_OFFERS_PANEL = v; GrandExchangeOffersPanel.__f_OFFERS_PANEL_done = true; }
  static __f_MAX_OFFERS_done = false;
  static get MAX_OFFERS() {
    if (!GrandExchangeOffersPanel.__f_MAX_OFFERS_done) { GrandExchangeOffersPanel.__f_MAX_OFFERS_done = true; GrandExchangeOffersPanel.__f_MAX_OFFERS = 8; }
    return GrandExchangeOffersPanel.__f_MAX_OFFERS;
  }
  static set MAX_OFFERS(v) { GrandExchangeOffersPanel.__f_MAX_OFFERS = v; GrandExchangeOffersPanel.__f_MAX_OFFERS_done = true; }
  grandExchangePlugin;
  constraints = new GridBagConstraints();
  cardLayout = new CardLayout();
  offerPanel = new JPanel();
  container = new JPanel(this.cardLayout);
  offerSlotPanels = new Array(GrandExchangeOffersPanel.MAX_OFFERS);

  static __ctorParams = {
    1: [{ type: "GrandExchangePlugin", ctor: () => GrandExchangePlugin }],
  };

  constructor(grandExchangePlugin) {
    super(...arguments);
    (this.grandExchangePlugin = grandExchangePlugin);
    setLayout(new BorderLayout());
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    (this.constraints.fill = GridBagConstraints.HORIZONTAL);
    (this.constraints.weightx = 1);
    (this.constraints.gridx = 0);
    (this.constraints.gridy = 0);
    let offersWrapper = new JPanel(new BorderLayout());
    offersWrapper.setBackground(ColorScheme.DARK_GRAY_COLOR);
    offersWrapper.add(this.offerPanel, BorderLayout.NORTH);
    this.offerPanel.setLayout(new GridBagLayout());
    this.offerPanel.setBorder(new EmptyBorder(10, 10, 10, 10));
    this.offerPanel.setBackground(ColorScheme.DARK_GRAY_COLOR);
    let errorWrapper = new JPanel(new BorderLayout());
    errorWrapper.setBackground(ColorScheme.DARK_GRAY_COLOR);
    let errorPanel = new PluginErrorPanel();
    errorWrapper.add(errorPanel, BorderLayout.NORTH);
    errorPanel.setBorder(new EmptyBorder(50, 20, 20, 20));
    errorPanel.setContent("No offers detected", "No grand exchange offers were found on your account.");
    this.container.add(offersWrapper, GrandExchangeOffersPanel.OFFERS_PANEL);
    this.container.add(errorWrapper, GrandExchangeOffersPanel.ERROR_PANEL);
    add(this.container, BorderLayout.CENTER);
    this.resetOffers();
  }

  static __clinitDone = false;
  static __clinit() {
    if (GrandExchangeOffersPanel.__clinitDone) return;
    GrandExchangeOffersPanel.__clinitDone = true;
  }

  resetOffers() {
    this.offerPanel.removeAll();
    Arrays.fill(this.offerSlotPanels, null);
    this.updateEmptyOffersPanel();
  }

  updateOffer(item, itemImage, newOffer, slot) {
    if (((newOffer == null) || (newOffer.getState() == GrandExchangeOfferState.EMPTY)))
    {
      if ((this.offerSlotPanels[slot] != null))
      {
        this.offerPanel.remove(this.offerSlotPanels[slot]);
        (this.offerSlotPanels[slot] = null);
        revalidate();
        repaint();
      }
      this.removeTopMargin();
      this.updateEmptyOffersPanel();
      return;
    }
    let offerSlot = this.offerSlotPanels[slot];
    if ((offerSlot == null))
    {
      (offerSlot = new GrandExchangeOfferSlot(this.grandExchangePlugin));
      (this.offerSlotPanels[slot] = offerSlot);
      this.offerPanel.add(offerSlot, this.constraints);
      (this.constraints.gridy++);
    }
    offerSlot.updateOffer(item, itemImage, newOffer);
    this.removeTopMargin();
    revalidate();
    repaint();
    this.updateEmptyOffersPanel();
  }

  removeTopMargin() {
    if ((this.offerPanel.getComponentCount() <= 0))
    {
      return;
    }
    let firstItem = this.offerPanel.getComponent(0);
    firstItem.setBorder(null);
  }

  updateEmptyOffersPanel() {
    let nullCount = 0;
    for (const slot of this.offerSlotPanels)
    {
      if ((slot == null))
      {
        (nullCount++);
      }
    }
    if ((nullCount == GrandExchangeOffersPanel.MAX_OFFERS))
    {
      this.offerPanel.removeAll();
      this.cardLayout.show(this.container, GrandExchangeOffersPanel.ERROR_PANEL);
    }
    else
    {
      this.cardLayout.show(this.container, GrandExchangeOffersPanel.OFFERS_PANEL);
    }
  }

}

