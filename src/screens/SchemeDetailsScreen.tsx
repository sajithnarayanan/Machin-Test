import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './styles';
import scheme from '../data/scheme.json';
import { NavChart } from '../components/NavChart';
import { BarChart } from '../components/BarChart';
import { Accordion } from '../components/Accordion';
import { Riskometer } from '../components/RiskoMeter';
import { DonutChart } from '../components/DonutChart';
import { ReturnCalculator } from '../components/ReturnCalculator';
import i18n from '../utils/i18n';

interface AnalyticsRowProps {
  icon: string | React.ReactNode;
  isIcon?: boolean;
  label: string;
  value: string;
  description: string;
}

const AnalyticsRow: React.FC<AnalyticsRowProps> = ({ icon, isIcon, label, value, description }) => (
  <View style={styles.analyticsItem}>
    <View style={styles.analyticsIconContainer}>
      {isIcon ? (
        icon
      ) : (
        <Text style={styles.analyticsIconText}>{icon}</Text>
      )}
    </View>
    <View style={styles.analyticsMainContent}>
      <View style={styles.analyticsLabelValue}>
        <Text style={styles.analyticsLabel}>{label} :</Text>
        <Text style={styles.analyticsValue}>{value}</Text>
      </View>
      <Text style={styles.analyticsDescription}>{description}</Text>
    </View>
  </View>
);

export default function SchemeDetailsScreen() {
  const data = scheme.result[0].mf_schemes[0];
  const [selectedPeriod, setSelectedPeriod] = useState('1Y');
  const [selectedReturnMode, setSelectedReturnMode] = useState('SIP');

  const [analysisReturnMode, setAnalysisReturnMode] = useState('SIP');
  const [allocationTab, setAllocationTab] = useState('Sector');

  const periods = ['1Y', '3Y', '5Y'];

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const currentReturn = useMemo(() => {
    const returnList = selectedReturnMode === 'SIP' ? data.sip_returns : data.lumpsum_return;
    if (!returnList) return 0;
    const found = returnList.find(r => r.month === selectedPeriod);
    if (found) return found.percentage;
    if (selectedPeriod === '5Y') {
      const max = returnList.find(r => r.month === 'MAX');
      if (max) return max.percentage;
    }
    return data.one_year_return || 0;
  }, [selectedReturnMode, selectedPeriod, data]);

  const graphData = useMemo(() => {
    if (!data.nav_json) return [];
    let filteredData = [...data.nav_json];
    const latestDate = new Date(filteredData[filteredData.length - 1].nav_date);
    const startDate = new Date(latestDate);
    if (selectedPeriod === '1Y') startDate.setFullYear(latestDate.getFullYear() - 1);
    else if (selectedPeriod === '3Y') startDate.setFullYear(latestDate.getFullYear() - 3);
    else if (selectedPeriod === '5Y') startDate.setFullYear(latestDate.getFullYear() - 5);

    const finalData = filteredData.filter(item => new Date(item.nav_date) >= startDate);
    const dataToShow = finalData.length > 5 ? finalData : filteredData;
    return dataToShow.map((item) => ({
      date: item.nav_date,
      nav: item.nav,
    }));
  }, [data.nav_json, selectedPeriod]);
  const allSchemes = scheme.result[0].mf_schemes;
  const returnAnalysisData = useMemo(() => {
    const returnList = analysisReturnMode === 'SIP' ? data.sip_returns : data.lumpsum_return;
    const found = returnList?.find(r => r.month === selectedPeriod);
    const schemeVal = Number(found ? found.percentage : data.one_year_return) || 0;
    let benchmarkVal = schemeVal * 0.9;
    let categoryVal = schemeVal * 0.85;
    return [
      { label: i18n.t('scheme'), value: Number(schemeVal.toFixed(2)), color: '#16A34A' },
      { label: i18n.t('benchmark'), value: Number(benchmarkVal.toFixed(2)), color: '#D1FAE5' },
      { label: i18n.t('categoryAvg'), value: Number(categoryVal.toFixed(2)), color: '#E5E7EB' },
    ];
  }, [analysisReturnMode, selectedPeriod, data]);

  const allocationData = useMemo(() => {
    if (allocationTab === 'Sector') {
      const colors = ['#10B981', '#3B82F6', '#A855F7', '#F59E0B', '#EF4444', '#6B7280'];
      const topSectors = data.mf_sector_details?.slice(0, 5) || [];
      const chartData = topSectors.map((s, i) => ({
        label: s.sector_name,
        value: s.percentage_assets,
        color: colors[i] || '#E5E7EB'
      }));

      const otherValue = data.mf_sector_details?.slice(5).reduce((acc, s) => acc + s.percentage_assets, 0) || 0;
      if (otherValue > 0) {
        chartData.push({ label: 'Others', value: Number(otherValue.toFixed(2)), color: colors[5] });
      }
      return chartData;
    } else {
      return [
        { label: 'Equity', value: 95.4, color: '#10B981' },
        { label: 'Cash', value: 4.6, color: '#F59E0B' },
      ];
    }
  }, [allocationTab, data.mf_sector_details]);

  const holdings = [
    { name: 'National Aluminium Co', value: '₹98', percentage: '3.3' },
    { name: 'Kalyan Jewellers India', value: '₹98', percentage: '5.3' },
    { name: 'Tata Communications', value: '₹97', percentage: '4.3' },
    { name: 'Hindustan Unilever', value: '₹95', percentage: '4.3' },
    { name: 'Adani Green Energy', value: '₹96', percentage: '1.3' },
    { name: 'TVS Motor Company', value: '₹98', percentage: '1.3' },
  ];

  const analytics = data.analytics_data || {};

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2F675A" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

        <View style={styles.headerBackground}>
          <View style={styles.headerRow}>
            <TouchableOpacity><Ionicons name="arrow-back" size={24} color="#FFFFFF" /></TouchableOpacity>
            <Text style={styles.headerTitle}>{i18n.t('headerTitle')}</Text>
            <View style={styles.headerIcons}>
              <TouchableOpacity><Ionicons name="search-outline" size={24} color="#FFFFFF" /></TouchableOpacity>
              <TouchableOpacity><Ionicons name="cart-outline" size={24} color="#FFFFFF" /></TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.schemeCard}>
          <View style={styles.schemeHeader}>
            <View style={styles.logoContainer}>
              {data.amc_image_icons ? (
                <Image source={{ uri: data.amc_image_icons }} style={{ width: 40, height: 40, borderRadius: 20 }} resizeMode="contain" />
              ) : (<Text style={{ fontSize: 20, color: '#16A34A', fontWeight: 'bold' }}>{data.amc_code.charAt(0)}</Text>)}
            </View>
            <View style={styles.schemeTitleContainer}>
              <Text style={styles.schemeName}>{data.scheme_name}</Text>
              <View style={styles.tagsContainer}>
                <View style={styles.tag}><Text style={styles.tagText}>{data.riskometer_value}</Text></View>
                <View style={styles.tag}><Text style={styles.tagText}>{data.category_name}</Text></View>
                <View style={styles.tag}><Text style={styles.tagText}>{data.sub_category_name}</Text></View>
              </View>
            </View>
          </View>
          <View style={styles.metricsGrid}>
            <View style={styles.metricItem}>
              <Text style={styles.metricLabel}>{i18n.t('navLabel')}</Text><Text style={{ fontSize: 12, color: '#6B7280', fontWeight: '400' }}>{formatDate(data.nav_date)}</Text>
              <Text style={styles.metricValue}>₹{data.nav_value} <Text style={{ color: '#16A34A', fontSize: 10 }}>(+{data.per_day_nav_percentage}%)</Text></Text>
            </View>
            <View style={styles.metricItem}>
              <Text style={styles.metricLabel}>{i18n.t('minSipLabel')}</Text>
              <Text style={styles.metricValue}>₹{data.min_sip_amount}</Text>
            </View>
            <View style={styles.metricItem}>
              <Text style={styles.metricLabel}>{i18n.t('aumValueLabel')}</Text>
              <Text style={styles.metricValue}>{data.aum_value}</Text>
            </View>
            <View style={styles.metricItem}>
              <Text style={styles.metricLabel}>{i18n.t('expenseRatioLabel')}</Text>
              <Text style={styles.metricValue}>{data.expense_ratio}%</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.returnSummary}>
            <View>
              <Text style={styles.returnLabel}>{i18n.t('returnsLabel')}</Text>
              <Text style={styles.largePercentage}>{currentReturn}% <Text style={{ fontSize: 12, color: '#6B7280', fontWeight: '400' }}> {data.riskometer_value}</Text></Text>
            </View>
            <View style={{ backgroundColor: '#ECFDF5', padding: 6, borderRadius: 8 }}><Text style={{ color: '#16A34A', fontSize: 12, fontWeight: '600' }}>+{currentReturn}% ({selectedPeriod})</Text></View>
          </View>
          <View style={styles.graphContainer}><NavChart data={graphData} /></View>
          <View style={styles.toggleContainer}>
            <TouchableOpacity style={[styles.toggleButton, selectedReturnMode === 'One Time' && styles.toggleActive]} onPress={() => setSelectedReturnMode('One Time')}><Text style={[styles.toggleText, selectedReturnMode === 'One Time' && styles.toggleTextActive]}>{i18n.t('oneTime')}</Text></TouchableOpacity>
            <TouchableOpacity style={[styles.toggleButton, selectedReturnMode === 'SIP' && styles.toggleActive]} onPress={() => setSelectedReturnMode('SIP')}><Text style={[styles.toggleText, selectedReturnMode === 'SIP' && styles.toggleTextActive]}>{i18n.t('sip')}</Text></TouchableOpacity>
          </View>
        </View>
        {/* Return Analysis */}
        <Accordion title={i18n.t('returnAnalysis')} iconName="bar-chart-outline">
          <View style={[styles.periodSelector, { marginBottom: 16 }]}>
            <TouchableOpacity style={[styles.periodTab, analysisReturnMode === 'SIP' && styles.periodTabActive, { flex: 1, alignItems: 'center' }]} onPress={() => setAnalysisReturnMode('SIP')}><Text style={[styles.periodText, analysisReturnMode === 'SIP' && styles.periodTextActive]}>{i18n.t('sipReturns')}</Text></TouchableOpacity>
            <TouchableOpacity style={[styles.periodTab, analysisReturnMode === 'Lumpsum' && styles.periodTabActive, { flex: 1, alignItems: 'center' }]} onPress={() => setAnalysisReturnMode('Lumpsum')}><Text style={[styles.periodText, analysisReturnMode === 'Lumpsum' && styles.periodTextActive]}>{i18n.t('pointToPoint')}</Text></TouchableOpacity>
          </View>
          <BarChart data={returnAnalysisData} />
        </Accordion>
        {/* */}
        {/* ANALYTICS SECTION */}
        <Accordion title={i18n.t('analytics')} iconName="stats-chart-outline">
          <View style={{ paddingVertical: 10 }}>
            <AnalyticsRow
              icon="β"
              label={i18n.t('beta')}
              value={analytics.beta || '0.85'}
              description={i18n.t('betaDesc')}
            />
            <AnalyticsRow
              isIcon
              icon={<Ionicons name="trending-up-outline" size={18} color="#10B981" />}
              label={i18n.t('stdDev')}
              value={`${analytics.standard_deviation}%` || '12%'}
              description={i18n.t('stdDevDesc')}
            />
            <AnalyticsRow
              icon="%"
              label={i18n.t('sharpeRatio')}
              value={analytics.sharpe_ratio || '0.9 - 1.0'}
              description={i18n.t('sharpeRatioDesc')}
            />
            <AnalyticsRow
              icon="α"
              label={i18n.t('alpha')}
              value={analytics.alpha || '6.28'}
              description={i18n.t('alphaDesc')}
            />
            <AnalyticsRow
              isIcon
              icon={<Ionicons name="bar-chart-outline" size={18} color="#10B981" />}
              label={i18n.t('sortinoRatio')}
              value={analytics.sortino_ratio || '1.2 - 1.4'}
              description={i18n.t('sortinoDesc')}
            />
            <AnalyticsRow
              isIcon
              icon={<Ionicons name="arrow-down-circle-outline" size={18} color="#10B981" />}
              label={i18n.t('downCapture')}
              value="70 - 75%"
              description={i18n.t('downCaptureDesc')}
            />
            <AnalyticsRow
              isIcon
              icon={<Ionicons name="trending-up-outline" size={18} color="#10B981" />}
              label={i18n.t('stdDev')}
              value="0.5"
              description={i18n.t('stableDesc')}
            />
            <AnalyticsRow
              isIcon
              icon={<Ionicons name="arrow-up-circle-outline" size={18} color="#10B981" />}
              label={i18n.t('upCapture')}
              value="95 - 100%"
              description={i18n.t('upCaptureDesc')}
            />
          </View>
        </Accordion>
        {/* */}

        {/* */}
        {/* ALLOCATION ANALYSIS */}
        <Accordion title={i18n.t('allocationAnalysis')} iconName="pie-chart-outline">
          <View style={styles.allocationTabs}>
            <TouchableOpacity style={[styles.allocationTab, allocationTab === 'Asset Class' && styles.allocationTabActive]} onPress={() => setAllocationTab('Asset Class')}><Text style={[styles.allocationTabText, allocationTab === 'Asset Class' && styles.allocationTabTextActive]}>{i18n.t('assetClass')}</Text></TouchableOpacity>
            <TouchableOpacity style={[styles.allocationTab, allocationTab === 'Sector' && styles.allocationTabActive]} onPress={() => setAllocationTab('Sector')}><Text style={[styles.allocationTabText, allocationTab === 'Sector' && styles.allocationTabTextActive]}>{i18n.t('sector')}</Text></TouchableOpacity>
          </View>
          <View style={styles.allocationContent}>
            <DonutChart data={allocationData} size={160} strokeWidth={24} />
            <View style={styles.allocationLegend}>
              {allocationData.map((item, index) => (
                <View key={index} style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: item.color }]} />
                  <Text style={styles.legendValue}>{item.value}%</Text>
                  <Text style={styles.legendLabel} numberOfLines={1}>{item.label}</Text>
                </View>
              ))}
            </View>
          </View>
        </Accordion>
        {/* */}
        {/* HOLDING ANALYSIS */}
        <Accordion title={i18n.t('holdingAnalysis')} iconName="briefcase-outline">
          <View style={styles.holdingTableHeader}>
            <Text style={[styles.colName, { fontWeight: '600' }]}>{i18n.t('securityName')}</Text>
            <Text style={[styles.colValue, { fontWeight: '600', textAlign: 'center' }]}>{i18n.t('valueMn')}</Text>
            <Text style={[styles.colValue, { fontWeight: '600' }]}>{i18n.t('holdingPercentage')}</Text>
          </View>
          {holdings.map((holding, index) => (
            <View key={index} style={styles.holdingTableRow}>
              <Text style={styles.colName}>{holding.name}</Text>
              <Text style={[styles.colValue, { textAlign: 'center' }]}>{holding.value}</Text>
              <Text style={styles.colValue}>{holding.percentage}</Text>
            </View>
          ))}
          <TouchableOpacity style={styles.viewMoreButton}><Text style={styles.viewMoreText}>{i18n.t('viewAllHoldings')}</Text><Ionicons name="chevron-down" size={12} color="#16A34A" /></TouchableOpacity>
        </Accordion>
        {/* */}
        {/*Riskometer */}
        <Accordion title="Riskometer" iconName="speedometer-outline" initialOpen={false}><Riskometer value={data.riskometer_value} /></Accordion>
        {/* */}
        <Accordion title={i18n.t('schemeInfo')} iconName="information-circle-outline">
          <View style={{ marginBottom: 16 }}><Text style={{ fontSize: 13, color: '#1F2937', fontWeight: '700', marginBottom: 6 }}>{i18n.t('objective')}:</Text><Text style={{ fontSize: 12, color: '#4B5563', lineHeight: 18 }}>{data.scheme_objective}</Text></View>
          <View style={styles.metricsGrid}>
            <View style={styles.metricItem}><View style={styles.metricInner}><Ionicons name="time-outline" size={14} color="#6B7280" /><Text style={styles.metricLabel}>{i18n.t('expenseRatioLabel')}</Text></View><Text style={styles.metricValue}>{data.expense_ratio}% <Text style={{ fontSize: 10, fontWeight: '400' }}>(Inclusive of GST)</Text></Text></View>
            <View style={styles.metricItem}><View style={styles.metricInner}><Ionicons name="wallet-outline" size={14} color="#6B7280" /><Text style={styles.metricLabel}>{i18n.t('fundSizeLabel')}</Text></View><Text style={styles.metricValue}>₹{data.aum_value}</Text></View>
            <View style={styles.metricItem}><View style={styles.metricInner}><Ionicons name="lock-closed-outline" size={14} color="#6B7280" /><Text style={styles.metricLabel}>{i18n.t('lockInPeriod')}</Text></View><Text style={styles.metricValue}>{data.lock_in_period === "0" ? 'Nil' : `${Number(data.lock_in_period) / 365} Years`}</Text></View>
            <View style={styles.metricItem}><View style={styles.metricInner}><Ionicons name="stats-chart-outline" size={14} color="#6B7280" /><Text style={styles.metricLabel}>{i18n.t('benchmark')}</Text></View><Text style={styles.metricValue}>{data.benchmark_index_name}</Text></View>
            <View style={styles.metricItem}><View style={styles.metricInner}><Ionicons name="home-outline" size={14} color="#6B7280" /><Text style={styles.metricLabel}>{i18n.t('amcNameLabel')}</Text></View><Text style={styles.metricValue}>{data.amc_name}</Text></View>
            <View style={styles.metricItem}><View style={styles.metricInner}><Ionicons name="home-outline" size={14} color="#6B7280" /><Text style={styles.metricLabel}>{i18n.t('amcAddressLabel')}</Text></View><Text style={styles.metricValue}>{data.amc_address1},{data.amc_address2}{data.amc_address3}{data.amc_address4}</Text></View>
          </View>
        </Accordion>
        {/* */}
        {/* FUND MANAGER SECTION */}
        <Accordion title={i18n.t('fundManagerTitle')} iconName="person-outline">
          <View style={{ paddingVertical: 10 }}>
            <View style={styles.managerItem}>
              <View style={styles.managerAvatar}>
                <Text style={styles.managerAvatarText}>{data.first_name.charAt(0)}</Text>
              </View>
              <View style={styles.managerInfo}>
                <Text style={styles.managerName}>{data.last_name}</Text>
                <Text style={styles.managerPeriod}>Sept 2017 - Present | 7 years</Text>
              </View>
            </View>
            <View style={styles.managerItem}>
              <View style={styles.managerAvatar}>
                <Text style={styles.managerAvatarText}>RT</Text>
              </View>
              <View style={styles.managerInfo}>
                <Text style={styles.managerName}>Rajeev Thakkar,</Text>
                <Text style={styles.managerPeriod}>Sept 2017 - Present | 7 years</Text>
              </View>
            </View>
            <View style={styles.managerItem}>
              <View style={styles.managerAvatar}>
                <Text style={styles.managerAvatarText}>RT</Text>
              </View>
              <View style={styles.managerInfo}>
                <Text style={styles.managerName}>Rajeev Thakkar,</Text>
                <Text style={styles.managerPeriod}>Sept 2017 - Present | 7 years</Text>
              </View>
            </View>
            <View style={styles.managerItem}>
              <View style={styles.managerAvatar}>
                <Text style={styles.managerAvatarText}>RT</Text>
              </View>
              <View style={styles.managerInfo}>
                <Text style={styles.managerName}>Rajeev Thakkar,</Text>
                <Text style={styles.managerPeriod}>Sept 2017 - Present | 7 years</Text>
              </View>
            </View>
          </View>
        </Accordion>
        {/* RETURN CALCULATOR */}
        <Accordion title={i18n.t('returnCalculator')} iconName="calculator-outline" initialOpen={false}>
          <ReturnCalculator initialRate={data.three_year_return} />
        </Accordion>


      </ScrollView>


    </View>
  );
}
